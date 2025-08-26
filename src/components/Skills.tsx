import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Section } from './Section';
import { SkillBadge } from './SkillBadge';
import { skills } from '@/data/site';
import { motion } from 'framer-motion';
import { Code, Network, Monitor, Globe } from 'lucide-react';

const categoryIcons = {
  'Telecom & Networking': Network,
  'Monitoring & Observability': Monitor,
  'Scripting & Automation': Code,
  'Web Development': Globe,
};

/**
 * Skills section component organized by categories
 */
export function Skills() {
  return (
    <Section 
      id="skills" 
      title="Technical Skills" 
      subtitle="Technologies and tools I work with"
      className="bg-slate-50 dark:bg-gray-800"
    >
      <div className="grid md:grid-cols-2 gap-8">
        {skills.map((skillCategory, categoryIndex) => {
          const IconComponent = categoryIcons[skillCategory.category as keyof typeof categoryIcons] || Code;
          
          return (
            <motion.div
              key={skillCategory.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
            >
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-900 overflow-hidden">
                <motion.div
                  className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-600"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: categoryIndex * 0.2 + 0.3 }}
                />
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center text-xl font-bold text-gray-900 dark:text-white">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: categoryIndex * 0.2 + 0.1, type: "spring" }}
                    >
                      <IconComponent className="h-6 w-6 mr-3 text-indigo-600 dark:text-indigo-400" />
                    </motion.div>
                    {skillCategory.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    {skillCategory.items.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.4, 
                          delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.5,
                          type: "spring"
                        }}
                      >
                        <SkillBadge skill={skill} />
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}