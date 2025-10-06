import React from 'react';
import { motion } from 'framer-motion';
import { Entity } from '../types';
import { Image, User, Building, Calendar, MapPin } from 'lucide-react';

interface EntityCardProps {
  entity: Entity;
  onClick: (entity: Entity) => void;
  isSelected?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const getEntityIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case 'person':
    case 'artist':
    case 'celebrity':
      return User;
    case 'organization':
    case 'company':
    case 'label':
      return Building;
    case 'event':
    case 'concert':
      return Calendar;
    case 'location':
    case 'venue':
      return MapPin;
    default:
      return Image;
  }
};

const getSizeClasses = (size: 'sm' | 'md' | 'lg') => {
  switch (size) {
    case 'sm':
      return {
        container: 'w-20 h-20',
        image: 'w-16 h-16',
        text: 'text-xs',
        icon: 'w-4 h-4',
      };
    case 'md':
      return {
        container: 'w-24 h-24',
        image: 'w-20 h-20',
        text: 'text-sm',
        icon: 'w-5 h-5',
      };
    case 'lg':
      return {
        container: 'w-32 h-32',
        image: 'w-28 h-28',
        text: 'text-base',
        icon: 'w-6 h-6',
      };
  }
};

export const EntityCard: React.FC<EntityCardProps> = ({
  entity,
  onClick,
  isSelected = false,
  size = 'md',
}) => {
  const IconComponent = getEntityIcon(entity.type);
  const sizeClasses = getSizeClasses(size);

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick(entity)}
      className={`
        relative cursor-pointer group transition-all duration-200
        ${sizeClasses.container}
        ${isSelected ? 'ring-2 ring-primary-500 ring-offset-2' : ''}
      `}
    >
      <div className="relative w-full h-full bg-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
        {entity.imageUrl ? (
          <img
            src={entity.imageUrl}
            alt={entity.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.nextElementSibling?.classList.remove('hidden');
            }}
          />
        ) : null}

        <div className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200 ${entity.imageUrl ? 'hidden' : ''}`}>
          <IconComponent className={`${sizeClasses.icon} text-primary-600`} />
        </div>

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="bg-white bg-opacity-90 rounded-full p-2">
              <Image className="w-4 h-4 text-gray-700" />
            </div>
          </div>
        </div>
      </div>

      {/* Entity name */}
      <div className="mt-2 text-center">
        <p className={`${sizeClasses.text} font-medium text-gray-900 truncate`} title={entity.name}>
          {entity.name}
        </p>
        <p className={`${sizeClasses.text} text-gray-500 truncate`} title={entity.type}>
          {entity.type}
        </p>
      </div>
    </motion.div>
  );
};
