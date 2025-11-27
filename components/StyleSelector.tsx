import React from 'react';
import { ArtStyle } from '../types';
import { ART_STYLES } from '../constants';
import * as LucideIcons from 'lucide-react';

interface StyleSelectorProps {
  selectedStyle: ArtStyle | null;
  onSelect: (style: ArtStyle) => void;
  disabled: boolean;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelect, disabled }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
        <LucideIcons.Brush className="w-5 h-5 text-indigo-400" />
        Choose a Style
      </h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {ART_STYLES.map((style) => {
          const isSelected = selectedStyle?.id === style.id;
          // Dynamic icon rendering
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const Icon = (LucideIcons as any)[style.iconName] || LucideIcons.Palette;

          return (
            <button
              key={style.id}
              onClick={() => onSelect(style)}
              disabled={disabled}
              className={`
                relative group overflow-hidden rounded-xl p-4 text-left transition-all duration-300
                border-2 flex flex-col gap-2 h-32 justify-between
                ${isSelected 
                  ? 'border-indigo-500 bg-slate-800 shadow-[0_0_20px_rgba(99,102,241,0.3)] scale-[1.02]' 
                  : 'border-slate-800 bg-slate-900/50 hover:border-slate-600 hover:bg-slate-800'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              {/* Background Gradient overlay */}
              <div className={`absolute inset-0 opacity-10 bg-gradient-to-br ${style.previewColor}`} />
              
              <div className={`
                p-2 rounded-lg w-fit transition-colors
                ${isSelected ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400 group-hover:text-white group-hover:bg-slate-700'}
              `}>
                <Icon className="w-5 h-5" />
              </div>

              <div>
                <span className={`block font-bold text-sm ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                    {style.name}
                </span>
                <span className="text-[10px] text-slate-500 line-clamp-2 leading-tight mt-1">
                    {style.description}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default StyleSelector;
