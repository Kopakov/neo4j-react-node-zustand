import React, { useState, KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export const ChatInput: React.FC = () => {
  const { currentMessage, setCurrentMessage, sendMessage, isLoading } = useAppStore();
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = async () => {
    if (currentMessage.trim() && !isLoading) {
      await sendMessage();
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky bottom-0 bg-white border-t border-gray-200 p-4"
    >
      <div className="max-w-4xl mx-auto">
        <div
          className={`relative flex items-end gap-3 p-3 bg-gray-50 rounded-2xl border-2 transition-all duration-200 ${isFocused ? 'border-primary-300 bg-white' : 'border-gray-200'
            }`}
        >
          <textarea
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Ask me anything about the knowledge graph..."
            className="flex-1 resize-none border-none outline-none bg-transparent text-gray-900 placeholder-gray-500 max-h-32"
            rows={1}
            disabled={isLoading}
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            disabled={!currentMessage.trim() || isLoading}
            className={`p-2 rounded-xl transition-colors duration-200 ${currentMessage.trim() && !isLoading
                ? 'bg-primary-500 text-white hover:bg-primary-600'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </motion.button>
        </div>

        <p className="text-xs text-gray-500 mt-2 text-center">
          Press Enter to send, Shift+Enter for new line
        </p>
      </div>
    </motion.div>
  );
};
