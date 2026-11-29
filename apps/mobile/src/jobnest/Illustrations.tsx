import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, {
  Circle,
  Path,
  Rect,
  G,
  Defs,
  LinearGradient,
  Stop,
  Polygon,
} from 'react-native-svg';
import { JobNestColors } from './JobNestTheme';

// -------------------------------------------------------------
// 1. SPLASH SCREEN ILLUSTRATION: Student with Backpack & Badges
// -------------------------------------------------------------
export const SplashIllustration: React.FC = () => {
  return (
    <View style={styles.splashWrap}>
      <Svg width="100%" height="100%" viewBox="0 0 290 270" fill="none">
        <Defs>
          <LinearGradient id="bgGrad" x1="145" y1="20" x2="145" y2="250" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor="#EAF7EE" stopOpacity="0.9" />
            <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
          </LinearGradient>
          <LinearGradient id="hoodieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#0F8A4B" />
            <Stop offset="100%" stopColor="#085B31" />
          </LinearGradient>
        </Defs>

        {/* Soft mint backdrop disc */}
        <Circle cx="145" cy="140" r="105" fill="url(#bgGrad)" />

        {/* City skyline silhouette in background */}
        <Rect x="60" y="140" width="22" height="60" fill="#DCFCE7" rx="2" />
        <Rect x="86" y="115" width="26" height="85" fill="#D1FAE5" rx="2" />
        <Rect x="180" y="125" width="24" height="75" fill="#DCFCE7" rx="2" />
        <Rect x="208" y="145" width="22" height="55" fill="#D1FAE5" rx="2" />

        {/* FLOATING BADGE 1: Briefcase (top left) */}
        <G transform="translate(42, 60)">
          <Circle cx="20" cy="20" r="19" fill="#DCFCE7" />
          <Rect x="11" y="14" width="18" height="12" rx="2.5" fill="#0F8A4B" />
          <Path d="M16 14V11.5C16 10.7 16.7 10 17.5 10H22.5C23.3 10 24 10.7 24 11.5V14" stroke="#0F8A4B" strokeWidth="1.8" />
          <Path d="M11 18H29" stroke="#DCFCE7" strokeWidth="1.5" />
        </G>

        {/* FLOATING BADGE 2: Graduation Cap (top right) */}
        <G transform="translate(220, 60)">
          <Circle cx="19" cy="19" r="18" fill="#DCFCE7" />
          <Path d="M19 11L9 16L19 21L29 16L19 11Z" fill="#0F8A4B" />
          <Path d="M12 18V23C12 25 15.5 26.5 19 26.5C22.5 26.5 26 25 26 23V18" fill="#0F8A4B" />
          <Path d="M26 18V23" stroke="#0F8A4B" strokeWidth="1.5" strokeLinecap="round" />
        </G>

        {/* FLOATING BADGE 3: Graduation Cap (mid right) */}
        <G transform="translate(232, 130)">
          <Circle cx="17" cy="17" r="16" fill="#DCFCE7" />
          <Path d="M17 10L8 14.5L17 19L26 14.5L17 10Z" fill="#0F8A4B" />
          <Path d="M11 16.5V20.5C11 22 14 23.5 17 23.5C20 23.5 23 22 23 20.5V16.5" fill="#0F8A4B" />
        </G>

        {/* MAIN CHARACTER: Young man */}
        {/* Backpack straps behind */}
        <Path d="M108 145C104 155 102 185 104 220" stroke="#064E3B" strokeWidth="10" strokeLinecap="round" />
        <Path d="M182 145C186 155 188 185 186 220" stroke="#064E3B" strokeWidth="10" strokeLinecap="round" />

        {/* Torso & Green Hoodie */}
        <Path
          d="M105 230C105 180 120 160 145 160C170 160 185 180 185 230H105Z"
          fill="url(#hoodieGrad)"
        />
        {/* Inner T-shirt */}
        <Path d="M138 160H152L148 180H142L138 160Z" fill="#F1F5F9" />

        {/* Neck */}
        <Rect x="139" y="132" width="12" height="18" fill="#F5CBA7" rx="4" />

        {/* Head & Face */}
        <Circle cx="145" cy="115" r="18" fill="#F5CBA7" />
        {/* Hair - Stylish black undercut */}
        <Path
          d="M127 114C127 100 134 94 146 94C158 94 163 100 163 108C159 106 150 106 142 110C136 113 130 114 127 114Z"
          fill="#1E293B"
        />
        {/* Eyebrows, Eye, Smile */}
        <Path d="M148 111H154" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
        <Circle cx="151" cy="115" r="1.8" fill="#1E293B" />
        <Path d="M149 123C151 125 154 125 156 123" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
        {/* Ear */}
        <Circle cx="132" cy="116" r="3.5" fill="#F5CBA7" />

        {/* Arms & Hands holding smartphone */}
        {/* Left arm */}
        <Path d="M112 180C118 198 128 210 146 208" stroke="#0F8A4B" strokeWidth="11" strokeLinecap="round" />
        {/* Right arm & Hand */}
        <Path d="M178 180C172 195 162 208 148 208" stroke="#0F8A4B" strokeWidth="11" strokeLinecap="round" />
        <Circle cx="148" cy="204" r="5" fill="#F5CBA7" />
        <Circle cx="154" cy="200" r="4.5" fill="#F5CBA7" />

        {/* Smartphone */}
        <Rect x="151" y="184" width="13" height="23" rx="2.5" fill="#1E293B" transform="rotate(8 151 184)" />
        <Rect x="152.5" y="186" width="10" height="19" rx="1.5" fill="#6EE7B7" transform="rotate(8 152.5 186)" />
      </Svg>
    </View>
  );
};

// -------------------------------------------------------------
// 2. ROCKET SETUP LOADING ILLUSTRATION
// -------------------------------------------------------------
export const RocketLoadingIllustration: React.FC = () => {
  return (
    <View style={styles.centerWrap}>
      <Svg width="220" height="220" viewBox="0 0 220 220" fill="none">
        <Defs>
          <LinearGradient id="rocketAura" x1="110" y1="10" x2="110" y2="210" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor="#DCFCE7" stopOpacity="0.95" />
            <Stop offset="100%" stopColor="#EAF7EE" stopOpacity="0.3" />
          </LinearGradient>
          <LinearGradient id="rocketBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#10B981" />
            <Stop offset="100%" stopColor="#065F46" />
          </LinearGradient>
          <LinearGradient id="fireGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#FBBF24" />
            <Stop offset="100%" stopColor="#F97316" />
          </LinearGradient>
        </Defs>

        {/* Soft mint backdrop disc */}
        <Circle cx="110" cy="110" r="95" fill="url(#rocketAura)" />

        {/* Stars */}
        <Circle cx="50" cy="70" r="2.5" fill="#10B981" opacity="0.6" />
        <Circle cx="170" cy="55" r="2" fill="#10B981" opacity="0.7" />
        <Circle cx="180" cy="140" r="2.5" fill="#10B981" opacity="0.5" />
        <Circle cx="45" cy="150" r="1.8" fill="#10B981" opacity="0.6" />

        {/* Smoke clouds at tail */}
        <Circle cx="76" cy="158" r="16" fill="#FFFFFF" opacity="0.9" />
        <Circle cx="90" cy="172" r="14" fill="#FFFFFF" opacity="0.85" />
        <Circle cx="66" cy="174" r="12" fill="#FFFFFF" opacity="0.7" />

        {/* Rocket Flame */}
        <Path d="M96 142L72 178C72 178 86 166 94 172C98 162 106 150 106 150Z" fill="url(#fireGrad)" />
        <Path d="M94 145L78 170C82 165 89 165 92 168Z" fill="#FDE047" />

        {/* ROCKET (Angled towards top-right) */}
        {/* Left & Right Fins */}
        <Path d="M86 136L68 148L80 120Z" fill="#047857" />
        <Path d="M124 98L152 116L126 128Z" fill="#047857" />

        {/* Rocket Body */}
        <Path
          d="M138 72C150 84 140 120 102 144C88 153 78 142 86 128C108 92 126 60 138 72Z"
          fill="#FFFFFF"
        />
        {/* Rocket Front Nosecone (Green) */}
        <Path
          d="M148 62C152 66 146 76 138 72C126 60 136 50 148 62Z"
          fill="#0F8A4B"
        />

        {/* Center Stripe */}
        <Path d="M112 102L124 90L130 96L118 108Z" fill="#0F8A4B" />

        {/* Porthole Window */}
        <Circle cx="120" cy="98" r="7" fill="#0F8A4B" />
        <Circle cx="120" cy="98" r="5" fill="#A7F3D0" />
      </Svg>
    </View>
  );
};

// -------------------------------------------------------------
// 3. HOME BANNER LAPTOP WORKER
// -------------------------------------------------------------
export const LaptopWorkerIllustration: React.FC = () => {
  return (
    <Svg width="95" height="95" viewBox="0 0 95 95" fill="none">
      {/* Soft circular aura */}
      <Circle cx="50" cy="50" r="40" fill="#0A6335" opacity="0.4" />
      
      {/* Person Torso in green jacket */}
      <Path d="M26 88C26 65 36 55 52 55C68 55 78 65 78 88H26Z" fill="#064E3B" />
      {/* Inner shirt */}
      <Rect x="48" y="55" width="8" height="16" fill="#FFFFFF" rx="2" />
      {/* Neck & Head */}
      <Rect x="47" y="44" width="10" height="12" fill="#F5CBA7" rx="2" />
      <Circle cx="52" cy="35" r="12" fill="#F5CBA7" />
      {/* Hair */}
      <Path d="M40 33C40 22 45 19 53 19C61 19 64 22 64 28C61 26 55 27 50 29C46 31 42 33 40 33Z" fill="#1E293B" />

      {/* Laptop Base & Screen */}
      <Rect x="34" y="68" width="36" height="20" rx="3" fill="#E2E8F0" />
      <Rect x="37" y="70" width="30" height="15" rx="1.5" fill="#38BDF8" />
      <Path d="M28 88H76L70 85H34L28 88Z" fill="#94A3B8" />
    </Svg>
  );
};

// -------------------------------------------------------------
// 4. TECHNOVA OFFICE BUILDING BANNER (FOR JOB DETAILS)
// -------------------------------------------------------------
export const OfficeBuildingBanner: React.FC = () => {
  return (
    <View style={styles.buildingContainer}>
      <Svg width="100%" height="180" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice">
        <Defs>
          <LinearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#7DD3FC" />
            <Stop offset="100%" stopColor="#E0F2FE" />
          </LinearGradient>
          <LinearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#1E293B" />
            <Stop offset="100%" stopColor="#0F172A" />
          </LinearGradient>
        </Defs>

        {/* Clear Sky */}
        <Rect width="400" height="180" fill="url(#skyGrad)" />

        {/* Modern corporate building */}
        <Polygon points="30,40 370,55 370,180 30,180" fill="url(#glassGrad)" />

        {/* Modern grid windows with reflective reflections */}
        <G stroke="#38BDF8" strokeWidth="1" opacity="0.35">
          <Path d="M45 75L355 88" />
          <Path d="M45 105L355 118" />
          <Path d="M45 135L355 148" />
          <Path d="M45 165L355 178" />

          <Path d="M80 50V180" />
          <Path d="M130 52V180" />
          <Path d="M180 54V180" />
          <Path d="M230 56V180" />
          <Path d="M280 58V180" />
          <Path d="M330 60V180" />
        </G>

        {/* TechNova Signboard on Building Facade */}
        <Rect x="75" y="70" width="110" height="26" rx="4" fill="#0284C7" opacity="0.85" />
        <Path
          d="M85 83H95M90 76V88M102 83C102 78 112 78 112 83M120 76V88"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Foreground Trees & Landscaping */}
        <Circle cx="20" cy="170" r="28" fill="#15803D" />
        <Circle cx="380" cy="170" r="32" fill="#166534" />
        <Circle cx="350" cy="175" r="24" fill="#22C55E" />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  splashWrap: {
    width: '100%',
    maxWidth: 290,
    aspectRatio: 290 / 260,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  buildingContainer: {
    width: '100%',
    height: 170,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#0F172A',
  },
});
