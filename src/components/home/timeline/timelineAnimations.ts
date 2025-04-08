
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
};

export const lineVariants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 1.5,
      ease: "easeInOut"
    }
  }
};

export const circleVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1, 
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
      delay: 0.2
    }
  },
  hover: {
    scale: 1.1,
    boxShadow: "0 0 15px rgba(209, 159, 51, 0.6)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  }
};
