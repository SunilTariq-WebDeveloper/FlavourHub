import React from "react";
import { motion } from "framer-motion";
import {
  FaUtensils,
  FaUsers,
  FaAward,
  FaLeaf,
  FaHandsHelping,
  FaHeart,
  FaStar,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const About = () => {
  const stats = [
    { icon: FaUtensils, value: "15+", label: "Years of Experience" },
    { icon: FaUsers, value: "50k+", label: "Happy Customers" },
    { icon: FaAward, value: "25+", label: "Awards Won" },
    { icon: FaLeaf, value: "100%", label: "Fresh Ingredients" },
  ];

  const team = [
    {
      name: "Chef Ahmed Raza",
      position: "Executive Chef",
      image:
        "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      bio: "Master chef with 20+ years of experience in authentic FlavourHub cuisine.",
    },
    {
      name: "Chef Fatima Khan",
      position: "Pastry Chef",
      image:
        "https://plus.unsplash.com/premium_photo-1661778091956-15dbe6e47442?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2hlZnxlbnwwfHwwfHx8MA%3D%3D",
      bio: "Specializes in traditional FlavourHub sweets and modern desserts.",
    },
    {
      name: "Ali Hassan",
      position: "Restaurant Manager",
      image:
        "https://plus.unsplash.com/premium_photo-1687697861242-03e99059e833?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      bio: "Ensuring warm FlavourHub hospitality for every guest.",
    },
  ];

  const values = [
    {
      icon: FaLeaf,
      title: "Fresh Ingredients",
      description:
        "We source only the freshest, locally-sourced ingredients from FlavourHub farms.",
    },
    {
      icon: FaHeart,
      title: "Traditional Recipes",
      description:
        "Centuries-old family recipes passed down through generations.",
    },
    {
      icon: FaHandsHelping,
      title: "Warm Hospitality",
      description: "Experience the famous FlavourHub warmth and hospitality.",
    },
    {
      icon: FaStar,
      title: "Quality Excellence",
      description: "Committed to delivering the highest quality in every dish.",
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative h-full flex items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl px-4"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Our Story
            </h1>
            <p className="text-xl text-white">
              A journey of passion, flavor, and authentic FlavourHub hospitality
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="flex flex-col md:flex-row items-center gap-12"
          >
            <motion.div variants={fadeInUp} className="md:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
                alt="Restaurant interior"
                className="rounded-2xl shadow-xl w-full"
              />
            </motion.div>
            <motion.div variants={fadeInUp} className="md:w-1/2">
              <span className="text-amber-500 text-sm font-semibold uppercase tracking-wider">
                Our Journey
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
                Bringing <span className="text-amber-500">FlavourHub</span>{" "}
                Flavors to Your Table
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 2010, our restaurant began as a small family-owned
                kitchen with a simple mission: to serve authentic FlavourHub
                cuisine made with love and tradition. What started as a dream
                has grown into one of the city's most beloved dining
                destinations.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our philosophy is simple: use the freshest ingredients, prepare
                each dish with traditional recipes passed down through
                generations, and treat every guest like family. We source our
                ingredients from local farmers, ensuring every meal supports our
                community.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we're proud to serve thousands of happy customers each
                year, bringing the rich heritage of FlavourHub cuisine to food
                lovers everywhere.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-amber-500 to-amber-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <stat.icon className="text-5xl mx-auto mb-4" />
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-amber-500 text-sm font-semibold uppercase tracking-wider">
              What Drives Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center group"
              >
                <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-500 transition-colors duration-300">
                  <value.icon className="text-4xl text-amber-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-amber-500 text-sm font-semibold uppercase tracking-wider">
              Our Culinary Experts
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Meet Our Team
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The passionate individuals behind your unforgettable dining
              experience
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-amber-500 font-semibold mb-3">
                    {member.position}
                  </p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-amber-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Experience Authentic FlavourHub Cuisine?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join us for a culinary journey you'll never forget
            </p>
            <Link to={"/reservations"}>
              <button className="bg-white text-amber-500 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Reserve a Table Today
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
