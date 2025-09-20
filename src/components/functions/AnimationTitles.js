import {motion} from "framer-motion"

// AnimationTitles component animates the display of a title character by character.
function AnimationTitles({title, className}) {
  // Variants for the main heading animation
  const hVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Stagger the animation of child elements
      },
    },
  };

  // Variants for each character (span) animation
  const spanVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
    },
  };

  return(
    // Motion.h1 applies the main heading animation variants
    <motion.h1
    variants={hVariants}
    initial="hidden"
    whileInView="visible"
    className={className}
  >
    {/* Split the title into characters and apply span animation to each */}
    {title.split("").map((char, index) => (
      <motion.span variants={spanVariants} key={index}>
        {char}
      </motion.span>
    ))}
  </motion.h1>
  )
}

export default AnimationTitles