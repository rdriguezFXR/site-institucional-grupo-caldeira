
import { motion } from "framer-motion";

const TimelineFooter = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.5 }}
      viewport={{ once: true }}
      className="text-center mt-20 max-w-4xl mx-auto"
    >
      <p className="text-xl text-gray-700 italic">
        "Ao longo dos anos, o Grupo Caldeira tem se dedicado à inovação e à qualidade, 
        cultivando parcerias estratégicas e expandindo seu portfólio para atender às 
        necessidades de um mercado em constante evolução."
      </p>
    </motion.div>
  );
};

export default TimelineFooter;
