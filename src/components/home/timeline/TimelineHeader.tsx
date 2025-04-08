
import { motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";

const TimelineHeader = () => {
  return (
    <div className="text-center mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="flex items-center justify-center gap-4 mb-6"
      >
        <Separator className="w-32 h-px bg-gold-500/50" />
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
          Nossa História
        </h2>
        <Separator className="w-32 h-px bg-gold-500/50" />
      </motion.div>
      
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        viewport={{ once: true }}
        className="text-lg text-gray-600 max-w-3xl mx-auto"
      >
        Conheça a trajetória do Grupo Caldeira e sua evolução ao longo dos anos, 
        estabelecendo novos negócios e expandindo horizontes.
      </motion.p>
    </div>
  );
};

export default TimelineHeader;
