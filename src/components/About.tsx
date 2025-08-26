import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Section } from './Section';
import { profile } from '@/data/site';
import { motion } from 'framer-motion';
import { MapPin, Mail, User } from 'lucide-react';
import pic1 from '../assets/mustafizur.jpg'

/**
 * About section component with photo and detailed information
 */
export function About() {
  return (
    <Section
      id="about"
      title="About Me"
      subtitle="Get to know more about my background and expertise"
      className="bg-white dark:bg-gray-900"
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Photo */}
        <motion.div
          className="text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative inline-block">
            <motion.div
              className="w-80 h-80 mx-auto lg:mx-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-6xl font-bold shadow-2xl overflow-hidden"
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                {/* {profile.name.split(' ').map(n => n[0]).join('')} */}
                <img
                  src={pic1}
                  alt='MD. MUSTAFIZUR RAHMAN'
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Animated background pattern */}
              <motion.div
                className="absolute inset-0 opacity-20"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform rotate-45"></div>
              </motion.div>
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -right-4 bg-indigo-600 text-white p-3 rounded-full shadow-lg"
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5, type: "spring" }}
              whileHover={{ scale: 1.1, rotate: 10 }}
            >
              <User className="h-6 w-6" />
            </motion.div>
          </div>
        </motion.div>

        {/* Content */}
        <div className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Network Operations Center Engineer
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                {profile.bio}
              </p>

              <div className="space-y-4">
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <Mail className="h-5 w-5 mr-3 text-indigo-600" />
                  <span>{profile.email}</span>
                </div>
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <MapPin className="h-5 w-5 mr-3 text-indigo-600" />
                  <span>{profile.location}</span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Core Expertise
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['Network Monitoring', 'Incident Response', 'CDR Analysis', 'VoIP Systems', 'Performance Optimization'].map((skill) => (
                    <Badge key={skill} variant="secondary" className="bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
}