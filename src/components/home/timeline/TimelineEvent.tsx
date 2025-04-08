
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { TimelineEvent } from "./timelineData";
import { itemVariants, circleVariants } from "./timelineAnimations";

interface TimelineEventProps {
  event: TimelineEvent;
  index: number;
}

const TimelineEventItem = ({ event, index }: TimelineEventProps) => {
  const isEven = index % 2 === 0;
  
  return (
    <div key={event.year} className={`flex mb-32 last:mb-0 ${isEven ? '' : 'flex-row-reverse'}`}>
      <div className={`w-1/2 ${isEven ? 'pr-12 text-right' : 'pl-12'}`}>
        <motion.div
          variants={itemVariants}
          className={`flex flex-col ${isEven ? 'items-end' : 'items-start'}`}
        >
          <span className="text-5xl font-bold text-gold-500">{event.year}</span>
          <div className={`mt-4 ${isEven ? 'text-right' : 'text-left'}`}>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
            <p className="text-gray-600">{event.description}</p>
          </div>
        </motion.div>
      </div>

      {/* Center circle with logo */}
      <motion.div
        variants={circleVariants}
        whileHover="hover"
        className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10"
      >
        <Card className="rounded-full w-24 h-24 flex items-center justify-center overflow-hidden border-4 border-white shadow-xl">
          <CardContent className="p-2 flex items-center justify-center w-full h-full">
            <img 
              src={event.logo} 
              alt={`${event.title} logo`} 
              className="max-w-full max-h-full object-contain" 
            />
          </CardContent>
        </Card>
      </motion.div>

      <div className={`w-1/2 ${isEven ? 'pl-12' : 'pr-12 text-right'}`}>
        {/* This div is intentionally empty to maintain layout */}
      </div>
    </div>
  );
};

export default TimelineEventItem;
