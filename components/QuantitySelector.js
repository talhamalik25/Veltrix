"use client";

export default function QuantitySelector({ quantity, onChange }) {
  return (
    <div className="flex items-center bg-surface-container-low rounded-full px-2 py-1">
      <button
        onClick={() => onChange(quantity - 1)}
        className="p-2 hover:bg-white rounded-full transition-colors cursor-pointer"
      >
        <span className="material-symbols-outlined !text-sm">remove</span>
      </button>
      <span className="px-4 font-bold text-sm select-none">{quantity}</span>
      <button
        onClick={() => onChange(quantity + 1)}
        className="p-2 hover:bg-white rounded-full transition-colors cursor-pointer"
      >
        <span className="material-symbols-outlined !text-sm">add</span>
      </button>
    </div>
  );
}
