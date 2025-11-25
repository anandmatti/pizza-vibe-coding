import React from 'react';
import { PizzaSpecial } from '../types';
import { Pizza, DollarSign, Tag, ChefHat } from 'lucide-react';

interface InputFormProps {
  data: PizzaSpecial;
  onChange: (field: keyof PizzaSpecial, value: string) => void;
}

export const InputForm: React.FC<InputFormProps> = ({ data, onChange }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-orange-100">
      <h2 className="text-2xl font-display text-pizza-red mb-6 flex items-center gap-2">
        <Pizza className="w-6 h-6" />
        The Special
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Pizza Name</label>
          <div className="relative">
            <input
              type="text"
              value={data.name}
              onChange={(e) => onChange('name', e.target.value)}
              placeholder="e.g. The Spicy Sunset"
              className="w-full pl-10 pr-4 py-3 bg-orange-50 border border-orange-200 rounded-xl focus:ring-2 focus:ring-pizza-red focus:border-transparent outline-none transition-all text-black"
            />
            <ChefHat className="w-5 h-5 text-orange-400 absolute left-3 top-3.5" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Key Ingredients</label>
          <textarea
            value={data.ingredients}
            onChange={(e) => onChange('ingredients', e.target.value)}
            placeholder="e.g. Pepperoni, jalapeños, hot honey drizzle..."
            className="w-full p-4 bg-orange-50 border border-orange-200 rounded-xl focus:ring-2 focus:ring-pizza-red focus:border-transparent outline-none transition-all h-24 resize-none text-black"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Price / Offer</label>
            <div className="relative">
              <input
                type="text"
                value={data.price}
                onChange={(e) => onChange('price', e.target.value)}
                placeholder="e.g. $14.99 or BOGO"
                className="w-full pl-10 pr-4 py-3 bg-orange-50 border border-orange-200 rounded-xl focus:ring-2 focus:ring-pizza-red focus:border-transparent outline-none transition-all text-black"
              />
              <DollarSign className="w-5 h-5 text-orange-400 absolute left-3 top-3.5" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Theme (Optional)</label>
            <div className="relative">
              <input
                type="text"
                value={data.theme}
                onChange={(e) => onChange('theme', e.target.value)}
                placeholder="e.g. Game Day, Rain"
                className="w-full pl-10 pr-4 py-3 bg-orange-50 border border-orange-200 rounded-xl focus:ring-2 focus:ring-pizza-red focus:border-transparent outline-none transition-all text-black"
              />
              <Tag className="w-5 h-5 text-orange-400 absolute left-3 top-3.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};