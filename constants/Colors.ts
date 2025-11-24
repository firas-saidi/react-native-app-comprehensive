const tintColorLight = '#4F46E5'; // Indigo 600
const tintColorDark = '#818CF8'; // Indigo 400

export default {
  light: {
    text: '#1F2937', // Gray 800
    background: '#F9FAFB', // Gray 50
    tint: tintColorLight,
    tabIconDefault: '#9CA3AF', // Gray 400
    tabIconSelected: tintColorLight,
    cardBackground: '#FFFFFF',
    border: '#E5E7EB', // Gray 200
    error: '#EF4444', // Red 500
    success: '#10B981', // Emerald 500
  },
  dark: {
    text: '#F9FAFB', // Gray 50
    background: '#111827', // Gray 900
    tint: tintColorDark,
    tabIconDefault: '#6B7280', // Gray 500
    tabIconSelected: tintColorDark,
    cardBackground: '#1F2937', // Gray 800
    border: '#374151', // Gray 700
    error: '#F87171', // Red 400
    success: '#34D399', // Emerald 400
  },
};
