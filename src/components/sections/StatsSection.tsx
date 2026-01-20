/**
 * Komponen Stats Section untuk Website BibitUnggul
 * Komponen ini menampilkan statistik perusahaan dengan animasi
 */

'use client';

import { motion } from 'framer-motion';
import { stats } from '@/data/services';
import { TrendingUp, Users, Award, Leaf } from 'lucide-react';

interface StatCardProps {
  /** Data statistik yang akan ditampilkan */
  stat: typeof stats[0];
  /** Index untuk animasi stagger */
  index: number;
}

/**
 * Komponen Stat Card
 * Menampilkan kartu statistik dengan icon dan angka
 */
function StatCard({ stat, index }: StatCardProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'TrendingUp':
        return TrendingUp;
      case 'Users':
        return Users;
      case 'Award':
        return Award;
      case 'Leaf':
        return Leaf;
      default:
        return TrendingUp;
    }
  };

  const Icon = getIcon(stat.icon);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="text-center"
    >
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon className="w-8 h-8 text-green-700" />
      </div>
      <div className="text-4xl font-bold text-gray-800 mb-2">{stat.number}</div>
      <div className="text-gray-600">{stat.label}</div>
    </motion.div>
  );
}

/**
 * Komponen Stats Section
 * Menampilkan grid statistik perusahaan
 */
export default function StatsSection() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}