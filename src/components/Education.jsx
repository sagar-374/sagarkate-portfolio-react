
import { motion } from 'framer-motion'
import {
  GraduationCap,
  School,
  Calendar,
  BookOpen,
  Award,
} from 'lucide-react'

export default function Education() {
  const education = [
    {
      title: 'Bachelor of Engineering',
      stream: 'Electronics & Telecommunication Engineering',
      college: "SVPM's College of Engineering, Malegaon, Baramati",
      year: '2021 - 2025',
      type: 'Engineering Graduate',
      marks: '8.45 CGPA / 10',
      description:
        'Focused on electronics, communication systems, and software development while building strong programming and full stack development skills through academic and personal projects.',
      color: 'cyan',
      Icon: GraduationCap,
    },
    {
      title: 'Higher Secondary Education (HSC)',
      stream: 'Science',
      college: 'D.P. Bhosale College, Koregaon',
      year: '2020 - 2021',
      type: 'Science Stream',
      marks: '77.00%',
      description:
        'Built a strong foundation in mathematics, physics, and analytical thinking which later supported software development and engineering studies.',
      color: 'purple',
      Icon: School,
    },
    {
      title: 'Secondary School Education (SSC)',
      stream: '10th Standard',
      college: 'Modern English School, Koregaon',
      year: '2018 - 2019',
      type: 'Secondary Education',
      marks: '77.60%',
      description:
        'Developed strong academic fundamentals, discipline, and problem-solving abilities that became the base for higher education and technical learning.',
      color: 'pink',
      Icon: School,
    },
  ]

  const colors = {
    cyan: {
      title: 'text-cyan-400',
      icon: 'bg-cyan-500/10',
      dot: 'bg-cyan-400 shadow-cyan-500/30',
      border: 'border-cyan-400/20',
      badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-400/20',
    },
    purple: {
      title: 'text-purple-400',
      icon: 'bg-purple-500/10',
      dot: 'bg-purple-400 shadow-purple-500/30',
      border: 'border-purple-400/20',
      badge: 'bg-purple-500/10 text-purple-300 border-purple-400/20',
    },
    pink: {
      title: 'text-pink-400',
      icon: 'bg-pink-500/10',
      dot: 'bg-pink-400 shadow-pink-500/30',
      border: 'border-pink-400/20',
      badge: 'bg-pink-500/10 text-pink-300 border-pink-400/20',
    },
  }

  return (
    <section id="education" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 uppercase tracking-[4px] mb-3">
            My Academic Journey
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            Education
          </h2>
        </motion.div>

        <div className="relative border-l border-cyan-500/30 ml-4 md:ml-10 space-y-12">

          {education.map((item, index) => {
            const Icon = item.Icon
            const style = colors[item.color]

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative pl-10"
              >
                <div
                  className={`absolute -left-[14px] top-4 w-7 h-7 rounded-full ${style.dot} shadow-lg`}
                />

                <div className={`glass rounded-[2rem] p-6 md:p-8 border ${style.border} hover:-translate-y-2 transition duration-300`}>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-5">

                    <div className={`w-16 h-16 shrink-0 rounded-2xl ${style.icon} flex items-center justify-center`}>
                      <Icon className={style.title} size={32} />
                    </div>

                    <div className="flex-1">
                      <h3 className={`text-xl md:text-2xl font-bold ${style.title}`}>
                        {item.title}
                      </h3>

                      <p className="text-slate-400 mt-1">
                        {item.stream}
                      </p>

                      <p className="text-slate-300 text-sm mt-2">
                        {item.college}
                      </p>
                    </div>

                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-slate-400">

                    <div className="flex items-center gap-2">
                      <Calendar size={18} />
                      <span>{item.year}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <BookOpen size={18} />
                      <span>{item.type}</span>
                    </div>

                  </div>

                  {/* Academic Marks */}
                  <div className="mt-6">
                    <div className={`inline-flex items-center gap-3 px-5 py-3 rounded-xl border ${style.badge}`}>
                      <Award size={24} />
                      <div>
                        <p className="text-xs uppercase tracking-wider opacity-70">
                          Academic Performance
                        </p>
                        <p className="text-xl font-extrabold">
                          {item.marks}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 text-slate-400 leading-relaxed">
                    {item.description}
                  </p>

                </div>
              </motion.div>
            )
          })}

        </div>
      </div>
    </section>
  )
}
