
import { motion } from "framer-motion";
import TimelineEventItem from "./TimelineEvent";
import { timelineEvents } from "./timelineData";
import { containerVariants, lineVariants } from "./timelineAnimations";

const TimelineContent = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="relative"
    >
      {/* Central horizontal line */}
      <motion.div
        variants={lineVariants}
        className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 h-1 bg-gradient-to-r from-gold-500/20 via-gold-500 to-gold-500/20 rounded-full"
        style={{ transformOrigin: "left" }}
      />

      <div className="relative py-12">
        {timelineEvents.map((event, index) => (
          <TimelineEventItem key={event.year} event={event} index={index} />
        ))}
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-10 w-40 h-40 bg-gold-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-10 w-60 h-60 bg-gold-500/5 rounded-full blur-3xl"></div>
    </motion.div>
  );
};

export default TimelineContent;
