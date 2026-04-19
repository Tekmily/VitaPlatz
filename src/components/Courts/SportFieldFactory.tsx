import React from 'react';

// Şablon tipleri
export type FieldType = 'field' | 'court' | 'ring' | 'lane' | 'board' | 'table' | 'route' | 'pool' | 'station';

export interface SportTemplateConfig {
  fieldType: FieldType;
  template: string;
  dimensions: { widthRatio: number; heightRatio: number };
  zones: string[];
  positions: { x: number; y: number; label: string }[];
  interactionMode: 'position_select' | 'istasyon_select' | 'lane_select' | 'none';
}

// Merkezi Spor Şablonları Kaydı
export const SportTemplateRegistry: Record<string, SportTemplateConfig> = {
  'Football': {
    fieldType: 'field',
    template: 'football_standard',
    dimensions: { widthRatio: 100, heightRatio: 60 },
    zones: ['penalty_box_left', 'penalty_box_right', 'center_circle'],
    positions: [{ x: 50, y: 50, label: 'Mevki' }],
    interactionMode: 'position_select'
  },
  'Basketball': {
    fieldType: 'court',
    template: 'basketball_court',
    dimensions: { widthRatio: 100, heightRatio: 50 },
    zones: ['key', 'three_point_arc'],
    positions: [{ x: 20, y: 50, label: 'Guard' }, { x: 80, y: 50, label: 'Pivot' }],
    interactionMode: 'position_select'
  },
  'Volleyball': {
    fieldType: 'court',
    template: 'volleyball_court',
    dimensions: { widthRatio: 100, heightRatio: 50 },
    zones: ['front_zone', 'back_zone'],
    positions: [{ x: 30, y: 50, label: 'Libero' }],
    interactionMode: 'position_select'
  },
  'Boxing': {
    fieldType: 'ring',
    template: 'boxing_ring',
    dimensions: { widthRatio: 100, heightRatio: 100 },
    zones: ['ring_center'],
    positions: [],
    interactionMode: 'none'
  },
  'Swimming': {
    fieldType: 'pool',
    template: 'swimming_pool',
    dimensions: { widthRatio: 100, heightRatio: 20 },
    zones: ['lane_1', 'lane_2', 'lane_3'],
    positions: [],
    interactionMode: 'lane_select'
  },
  'Fitness': {
    fieldType: 'station',
    template: 'fitness_station',
    dimensions: { widthRatio: 100, heightRatio: 100 },
    zones: ['station_1', 'station_2'],
    positions: [],
    interactionMode: 'istasyon_select'
  }
};

// Fallback şablonu
export const FallbackTemplate: SportTemplateConfig = {
  fieldType: 'field',
  template: 'generic_field',
  dimensions: { widthRatio: 100, heightRatio: 100 },
  zones: [],
  positions: [],
  interactionMode: 'none'
};

// Sport Detector
export const detectSportTemplate = (sportType: string): SportTemplateConfig => {
  return SportTemplateRegistry[sportType] || FallbackTemplate;
};

// AutoFieldRenderer bileşeni (SVG üretici)
export const AutoFieldRenderer: React.FC<{ sport: string }> = ({ sport }) => {
  const config = detectSportTemplate(sport);

  return (
    <div className="w-full h-full relative" style={{ aspectRatio: `${config.dimensions.widthRatio} / ${config.dimensions.heightRatio}` }}>
      <svg viewBox={`0 0 ${config.dimensions.widthRatio} ${config.dimensions.heightRatio}`} className="w-full h-full">
        {/* Zemin */}
        <rect width="100%" height="100%" fill="#1a1a1a" />
        
        {/* Dinamik çizim mantığı buraya gelecek */}
        <text x="50%" y="50%" fill="white" fontSize="5" textAnchor="middle">
          {sport} - {config.template}
        </text>
      </svg>
    </div>
  );
};
