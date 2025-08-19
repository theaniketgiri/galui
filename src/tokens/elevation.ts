import type { Elevation } from '../types/theme';

export const elevation: Elevation = {
  level0: {
    elevation: 0,
    shadowColor: '#000000',
    shadowOpacity: 0,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 0 },
    webBoxShadow: 'none'
  },
  level1: {
    elevation: 1,
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    webBoxShadow: '0 1px 2px rgba(0,0,0,0.1)'
  },
  level2: {
    elevation: 3,
    shadowColor: '#000000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    webBoxShadow: '0 2px 6px rgba(0,0,0,0.15)'
  },
  level3: {
    elevation: 6,
    shadowColor: '#000000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    webBoxShadow: '0 4px 12px rgba(0,0,0,0.2)'
  },
  level4: {
    elevation: 12,
    shadowColor: '#000000',
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    webBoxShadow: '0 8px 24px rgba(0,0,0,0.25)'
  }
};


