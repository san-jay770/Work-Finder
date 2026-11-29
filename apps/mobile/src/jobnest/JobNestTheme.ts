import { Dimensions, Platform } from 'react-native';

export const JobNestColors = {
  // Primary Brand Colors (from Master Prompt Part 1.2)
  primary: '#008C52',
  darkGreen: '#006B40',
  secondaryGreen: '#13A66A',
  lightGreen: '#E7F6EE',
  paleGreen: '#F1FAF5',

  // Neutrals
  white: '#FFFFFF',
  appBackground: '#F7FAF8',
  primaryText: '#17231D',
  secondaryText: '#718078',
  mutedText: '#98A49D',
  border: '#E1EAE5',
  cardBorder: '#E8EEE9',
  inputBackground: '#F8FBF9',

  // Status Colors
  success: '#159A5B',
  warning: '#E6A23C',
  error: '#DC4C4C',

  // Accents & Pastels for Badges / Metrics
  bluePastel: '#EFF6FF',
  blueText: '#2563EB',
  amberPastel: '#FFFBEB',
  amberText: '#D97706',
  indigoPastel: '#EEF2FF',
  indigoText: '#4F46E5',
  redPastel: '#FEF2F2',
  redText: '#DC2626',
};

export const JobNestTypography = {
  fontFamily: Platform.select({
    ios: 'System',
    android: 'Roboto',
    default: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  }),
  screenHeading: {
    fontSize: 22,
    fontWeight: '700' as const,
    lineHeight: 28,
    color: JobNestColors.primaryText,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 22,
    color: JobNestColors.primaryText,
  },
  cardHeading: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: JobNestColors.primaryText,
  },
  bodyText: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 19,
    color: JobNestColors.secondaryText,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: JobNestColors.primaryText,
    marginBottom: 6,
  },
  inputText: {
    fontSize: 13,
    fontWeight: '400' as const,
    color: JobNestColors.primaryText,
  },
  smallHelper: {
    fontSize: 11,
    fontWeight: '400' as const,
    color: JobNestColors.mutedText,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: JobNestColors.white,
  },
};

export const JobNestSpacing = {
  iconToText: 4,
  compact: 8,
  field: 12,
  standard: 16,
  section: 20,
  largeSection: 24,
  screenSection: 32,
};

export const JobNestComponents = {
  button: {
    height: 48,
    borderRadius: 12,
    backgroundColor: JobNestColors.primary,
  },
  input: {
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: JobNestColors.border,
    backgroundColor: JobNestColors.inputBackground,
    paddingHorizontal: 12,
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: JobNestColors.cardBorder,
    backgroundColor: JobNestColors.white,
    shadowColor: 'rgba(20, 50, 35, 0.04)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  selectedCard: {
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: JobNestColors.primary,
    backgroundColor: JobNestColors.paleGreen,
  },
};
