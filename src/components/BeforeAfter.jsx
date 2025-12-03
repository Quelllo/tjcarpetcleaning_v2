import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e) => {
    if (isDragging.current) {
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <section id="results" className="section-padding bg-navy-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-azure-400 font-semibold text-sm uppercase tracking-wider">See the Difference</span>
          <h2 className="heading-lg text-white mt-4 mb-6">
            Real Results, Real Transformations
          </h2>
          <p className="text-navy-300 text-lg max-w-2xl mx-auto">
            Drag the slider to see the dramatic before and after results of our professional carpet cleaning service.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div
            ref={containerRef}
            className="relative aspect-[16/10] rounded-2xl overflow-hidden cursor-ew-resize select-none shadow-2xl"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
          >
            {/* Before Image (Dirty Carpet) */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-stone-700 to-stone-800">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-full h-full absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                  }} />
                  <span className="relative z-10 bg-stone-900/80 text-stone-300 px-4 py-2 rounded-full text-sm font-semibold">
                    Before Cleaning
                  </span>
                </div>
              </div>
              {/* Stain overlays */}
              <div className="absolute top-1/4 left-1/3 w-32 h-24 bg-amber-800/60 rounded-full blur-xl" />
              <div className="absolute bottom-1/3 right-1/4 w-40 h-32 bg-stone-600/50 rounded-full blur-2xl" />
              <div className="absolute top-1/2 left-1/2 w-24 h-20 bg-amber-900/40 rounded-full blur-lg" />
            </div>

            {/* After Image (Clean Carpet) */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-cream-100 via-azure-50 to-white"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-full h-full absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%230ea5e9' fill-opacity='0.05' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
                  }} />
                  <span className="relative z-10 bg-azure-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    After Cleaning
                  </span>
                </div>
              </div>
              {/* Clean shine effects */}
              <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-white/60 rounded-full blur-2xl" />
              <div className="absolute bottom-1/4 left-1/3 w-40 h-40 bg-azure-100/40 rounded-full blur-3xl" />
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
              style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center">
                <ArrowLeftRight size={20} className="text-azure-600" />
              </div>
            </div>
          </div>

          {/* Labels */}
          <div className="flex justify-between mt-6 px-4">
            <span className="text-navy-400 font-medium">Before</span>
            <span className="text-azure-400 font-medium">After</span>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-navy-700"
        >
          {[
            { value: '98%', label: 'Stain Removal Rate' },
            { value: '24hr', label: 'Drying Time' },
            { value: '100%', label: 'Eco-Friendly' },
            { value: '5yr', label: 'Equipment Warranty' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-navy-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

