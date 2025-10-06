import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Loader2, AlertCircle } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { EntityCard } from './EntityCard';

export const EntityPanel: React.FC = () => {
  const {
    isEntityPanelOpen,
    toggleEntityPanel,
    primaryEntities,
    relatedEntities,
    selectedEntity,
    selectEntity,
    exploreEntity,
    isLoading,
    error,
  } = useAppStore();

  const handleEntityClick = async (entity: any) => {
    selectEntity(entity);
    await exploreEntity(entity.id);
  };

  if (!isEntityPanelOpen) {
    return (
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={toggleEntityPanel}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-50 bg-primary-500 text-white p-3 rounded-full shadow-lg hover:bg-primary-600 transition-colors duration-200"
      >
        <Search className="w-5 h-5" />
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      className="fixed right-0 top-0 h-full w-80 bg-white border-l border-gray-200 shadow-xl z-40 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-900">Knowledge Graph</h2>
        <button
          onClick={toggleEntityPanel}
          className="p-1 hover:bg-gray-200 rounded-lg transition-colors duration-200"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2"
          >
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-800">Error</p>
              <p className="text-sm text-red-600">{error}</p>
            </div>
          </motion.div>
        )}

        {/* Loading State */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-center py-8"
          >
            <Loader2 className="w-6 h-6 animate-spin text-primary-500" />
          </motion.div>
        )}

        {/* Primary Entities */}
        {primaryEntities.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              Primary Entities
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {primaryEntities.map((entity) => (
                <EntityCard
                  key={entity.id}
                  entity={entity}
                  onClick={handleEntityClick}
                  isSelected={selectedEntity?.id === entity.id}
                  size="md"
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Related Entities */}
        {relatedEntities.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              Related Entities
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {relatedEntities.map((entity) => (
                <EntityCard
                  key={entity.id}
                  entity={entity}
                  onClick={handleEntityClick}
                  isSelected={selectedEntity?.id === entity.id}
                  size="sm"
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {!isLoading && primaryEntities.length === 0 && relatedEntities.length === 0 && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <Search className="w-12 h-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No entities found</h3>
            <p className="text-sm text-gray-500 max-w-xs">
              Ask a question to discover entities in the knowledge graph
            </p>
          </motion.div>
        )}

        {/* Selected Entity Details */}
        <AnimatePresence>
          {selectedEntity && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-gray-50 rounded-lg p-4 space-y-3"
            >
              <h4 className="font-medium text-gray-900">Selected Entity</h4>
              <div className="space-y-2">
                <div>
                  <span className="text-sm font-medium text-gray-600">Name:</span>
                  <p className="text-sm text-gray-900">{selectedEntity.name}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-600">Type:</span>
                  <p className="text-sm text-gray-900">{selectedEntity.type}</p>
                </div>
                {selectedEntity.properties && Object.keys(selectedEntity.properties).length > 0 && (
                  <div>
                    <span className="text-sm font-medium text-gray-600">Properties:</span>
                    <div className="mt-1 space-y-1">
                      {Object.entries(selectedEntity.properties)
                        .filter(([key, value]) => value !== null && value !== undefined && value !== '')
                        .slice(0, 3)
                        .map(([key, value]) => (
                          <div key={key} className="flex justify-between text-xs">
                            <span className="text-gray-500 capitalize">{key}:</span>
                            <span className="text-gray-900 truncate ml-2">
                              {String(value).length > 20
                                ? `${String(value).substring(0, 20)}...`
                                : String(value)
                              }
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
