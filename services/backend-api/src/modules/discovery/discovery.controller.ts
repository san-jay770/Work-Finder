import { Router, Request, Response, NextFunction } from 'express';
import { DatabaseService } from '../../database/connection.js';
import { Repository, JobRecord } from '../../database/repository.js';

export const discoveryRouter = Router();

// Haversine Distance helper
function calculateHaversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371.0; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180.0;
  const dLon = ((lon2 - lon1) * Math.PI) / 180.0;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180.0) *
      Math.cos((lat2 * Math.PI) / 180.0) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

// GET /discovery/nearby - Geospatial search using PostGIS or Haversine
discoveryRouter.get('/nearby', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const lat = req.query.lat ? parseFloat(req.query.lat as string) : null;
    const lon = req.query.lon ? parseFloat(req.query.lon as string) : null;
    const radiusKm = req.query.radiusKm ? parseFloat(req.query.radiusKm as string) : 10;
    const city = (req.query.city as string) || '';

    // If PostGIS is enabled in PostgreSQL
    if (DatabaseService.isDbConnected() && DatabaseService.isPostGisAvailable() && lat !== null && lon !== null) {
      const radiusMeters = radiusKm * 1000;
      const sql = `
        SELECT j.*, 
               ST_Distance(jl.geom::geography, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography) / 1000.0 as distance_km
        FROM jobs j
        JOIN job_locations jl ON j.id = jl.job_id
        WHERE j.publication_status = 'ACTIVE'
          AND ST_DWithin(jl.geom::geography, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography, $3)
        ORDER BY distance_km ASC;
      `;
      const rows = await DatabaseService.query(sql, [lon, lat, radiusMeters]);
      return res.status(200).json({
        engine: 'POSTGIS_GEOSPATIAL',
        count: rows.length,
        radiusKm,
        jobs: rows,
      });
    }

    // Fallback: Haversine distance computation or city filter
    const allJobs = await Repository.getAllJobs({ status: 'ACTIVE' });
    let eligibleJobs: (JobRecord & { distanceKm?: number })[] = [];

    if (lat !== null && lon !== null) {
      eligibleJobs = allJobs
        .map((job) => {
          const loc = job.locations && job.locations[0];
          const jobLat = loc?.latitude || 11.4589;
          const jobLon = loc?.longitude || 78.1882;
          const dist = calculateHaversineKm(lat, lon, jobLat, jobLon);
          return { ...job, distanceKm: dist };
        })
        .filter((job) => (job.distanceKm || 0) <= radiusKm)
        .sort((a, b) => (a.distanceKm || 0) - (b.distanceKm || 0));

      return res.status(200).json({
        engine: 'HAVERSINE_MATHEMATICAL',
        count: eligibleJobs.length,
        radiusKm,
        userLocation: { lat, lon },
        jobs: eligibleJobs,
      });
    }

    // Fallback to text city filter if GPS coordinates are not provided
    if (city) {
      eligibleJobs = allJobs.filter((j) =>
        j.locations?.some((l) => l.city.toLowerCase().includes(city.toLowerCase()))
      );
      return res.status(200).json({
        engine: 'CITY_TEXT_MATCH',
        count: eligibleJobs.length,
        city,
        jobs: eligibleJobs,
      });
    }

    return res.status(200).json({
      engine: 'ALL_ACTIVE',
      count: allJobs.length,
      jobs: allJobs,
    });
  } catch (err) {
    next(err);
  }
});

// GET /discovery/search - Filtered job search
discoveryRouter.get('/search', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { q, category, employmentType, workMode, minSalary, maxSalary } = req.query;
    let jobs = await Repository.getAllJobs({ status: 'ACTIVE', search: q as string });

    if (category) {
      jobs = jobs.filter((j) => j.categoryId.toLowerCase() === (category as string).toLowerCase());
    }
    if (employmentType) {
      jobs = jobs.filter((j) => j.employmentType === employmentType);
    }
    if (workMode) {
      jobs = jobs.filter((j) => j.workMode === workMode);
    }
    if (minSalary) {
      jobs = jobs.filter((j) => j.salaryMax >= parseFloat(minSalary as string));
    }
    if (maxSalary) {
      jobs = jobs.filter((j) => j.salaryMin <= parseFloat(maxSalary as string));
    }

    res.status(200).json({
      count: jobs.length,
      jobs,
    });
  } catch (err) {
    next(err);
  }
});
