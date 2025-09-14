import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, Globe, Heart, Leaf, Shield } from 'lucide-react'

const About = () => {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [storyRef, storyInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [valuesRef, valuesInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [teamRef, teamInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We pursue perfection in every detail, from design conception to final delivery, ensuring each piece meets our exacting standards.'
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'Committed to responsible fashion, we prioritize eco-friendly materials and ethical manufacturing processes.'
    },
    {
      icon: Heart,
      title: 'Craftsmanship',
      description: 'Our artisans bring generations of expertise to every piece, creating timeless designs that celebrate traditional techniques.'
    },
    {
      icon: Shield,
      title: 'Authenticity',
      description: 'We believe in genuine luxury, creating original designs that reflect true sophistication and individual style.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building lasting relationships with our customers, suppliers, and communities through transparency and mutual respect.'
    },
    {
      icon: Globe,
      title: 'Innovation',
      description: 'Continuously evolving our designs and processes while staying true to our heritage and commitment to quality.'
    }
  ]

  const stats = [
    { number: '25+', label: 'Years of Excellence' },
    { number: '100k+', label: 'Satisfied Customers' },
    { number: '50+', label: 'Countries Served' },
    { number: '500+', label: 'Unique Designs' }
  ]

  const team = [
    {
      name: 'Alessandro Martinez',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      bio: 'With over 15 years in luxury fashion, Alessandro brings unparalleled vision and creativity to every collection.'
    },
    {
      name: 'Sofia Chen',
      role: 'Head of Design',
      image: 'https://images.unsplash.com/photo-1494790108755-2616c27c2f62?w=400&q=80',
      bio: 'Sofia\'s innovative approach to sustainable luxury has shaped our commitment to responsible fashion.'
    },
    {
      name: 'Marcus Thompson',
      role: 'Master Craftsman',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
      bio: 'Marcus oversees our artisan workshops, ensuring every piece meets our exacting standards of quality.'
    },
    {
      name: 'Elena Rodriguez',
      role: 'Brand Director',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      bio: 'Elena guides our brand vision, connecting our heritage with contemporary luxury experiences.'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative h-[80vh] flex items-center justify-center overflow-hidden"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80)'
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1 
            className="text-5xl md:text-7xl font-serif font-bold mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            Our Story
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl font-light max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Where timeless elegance meets contemporary sophistication. 
            Crafting luxury fashion that transcends trends and celebrates individuality.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section ref={storyRef} className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 mb-8">
                Crafted with Passion, Worn with Pride
              </h2>
              <div className="space-y-6 text-neutral-600 leading-relaxed">
                <p>
                  Founded in 1998 by visionary designer Alessandro Martinez, Borzz emerged from a simple 
                  yet powerful belief: that true luxury lies in the perfect marriage of exceptional 
                  craftsmanship and timeless design.
                </p>
                <p>
                  What started as a small atelier in Milan has grown into a globally recognized brand, 
                  yet we've never lost sight of our core values. Every piece that bears the Borzz name 
                  is a testament to our unwavering commitment to quality, sustainability, and the 
                  artisan traditions that have defined luxury fashion for generations.
                </p>
                <p>
                  Today, we continue to push boundaries while honoring our heritage, creating pieces 
                  that don't just follow trends but set them. Our collections speak to those who 
                  appreciate the finest things in life and understand that true style is eternal.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="aspect-[4/5] rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80"
                  alt="Borzz Atelier"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1521762059855-02fe7bb8d1ad?w=400&q=80"
                    alt="Craftsmanship"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&q=80"
                    alt="Design Process"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="section-padding bg-neutral-50">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              The principles that guide every decision we make and every piece we create
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="text-center p-8 bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 50 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-full flex items-center justify-center">
                  <value.icon size={32} className="text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="section-padding bg-neutral-900 text-white">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={statsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Borzz by Numbers
            </h2>
            <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
              A legacy of excellence reflected in our achievements
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-6xl font-bold text-primary-500 mb-2">
                  {stat.number}
                </div>
                <div className="text-neutral-400 text-lg">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="section-padding">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              The passionate individuals behind every Borzz creation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 50 }}
                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="relative overflow-hidden rounded-lg aspect-[3/4] mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                  {member.name}
                </h3>
                
                <p className="text-primary-600 font-medium mb-4">
                  {member.role}
                </p>
                
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-400 text-neutral-900">
        <div className="container-custom text-center">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Join Our Journey
            </h2>
            <p className="text-xl text-neutral-800 mb-8 max-w-3xl mx-auto">
              Become part of a community that values exceptional quality, timeless style, 
              and the artistry that goes into every piece we create.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/shop"
                className="inline-block bg-neutral-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-neutral-800 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Collection
              </motion.a>
              
              <motion.a
                href="/contact"
                className="inline-block bg-white text-neutral-900 px-8 py-4 rounded-lg font-semibold hover:bg-neutral-100 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get in Touch
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}

export default About