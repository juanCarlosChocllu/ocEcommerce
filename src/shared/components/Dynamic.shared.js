import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import useScreenSize from '../hooks/useScreenSize.shared';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { 
      duration: 0.5, 
      when: "beforeChildren", 
      staggerChildren: 0.1 
    } 
  }
};

const textVariants = {
  hidden: { y: 20 },
  visible: { y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const imageVariants = {
  hidden: { scale: 0.9 },
  visible: { scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

const iframeVariants = {
  hidden: { x: -20 },
  visible: { x: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const buttonVariants = {
  hidden: { scale: 0.8 },
  visible: { scale: 1, transition: { duration: 0.3, ease: "easeOut" } }
};

const typingAnimation = {
  hidden: { width: '0%' },
  visible: { width: '100%', transition: { duration: 1, ease: "easeOut" } }
};

function AnimatedSection({ frases, imageSrc, isBackground, onButtonClick, defaultDimensions = { width: 1920, height: 1080 } }) {
  const screenSize = useScreenSize();
  const controls = useAnimation();
  const [ref, inView] = useInView({ 
    triggerOnce: false, 
    threshold: 0.1,
    rootMargin: '-10% 0px -10% 0px'
  });

  React.useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [inView, controls]);

  const scaleFactor = Math.min(
    screenSize.width / defaultDimensions.width,
    screenSize.height / defaultDimensions.height
  );

  const getResponsiveValue = (value) => {
    if (typeof value === 'object') {
      return value[screenSize.deviceType] || value.desktop;
    }
    return value;
  };

  const getScaledValue = (value) => {
    const responsiveValue = getResponsiveValue(value);
    return typeof responsiveValue === 'number' ? responsiveValue * scaleFactor : responsiveValue;
  };

  const getResponsiveClasses = (styles) => {
    if (!styles) return '';
    return getResponsiveValue(styles) || '';
  };

  const getPositionStyle = (x, y, fontSize) => ({
    left: `${getResponsiveValue(x)}%`,
    top: `${getResponsiveValue(y)}%`,
    fontSize: `${getScaledValue(fontSize)}px`,
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
  });

  const getImageStyle = (imgWidth, imgHeight) => ({
    width: `${getScaledValue(imgWidth)}px`,
    height: `${getScaledValue(imgHeight)}px`,
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
  });

  const getIframeStyle = (imgWidth, imgHeight) => ({
    width: `${getScaledValue(imgWidth)}px`,
    height: `${getScaledValue(imgHeight)}px`,
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
  });

  const getButtonStyle = (x, y, btnWidth, btnHeight, fontSize) => ({
    left: `${getResponsiveValue(x)}%`,
    top: `${getResponsiveValue(y)}%`,
    width: `${getScaledValue(btnWidth)}px`,
    height: `${getScaledValue(btnHeight)}px`,
    fontSize: `${getScaledValue(fontSize)}px`,
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
  });

  // Calculate aspect ratio based on device type
  const getAspectRatio = () => {
    switch (screenSize.deviceType) {
      case 'mobile':
        return '56.25%'; 
      case 'tablet':
        return '56.25%'; 
      default:
        return '56.25%'; 
    }
  };

  return (
    <motion.div 
      ref={ref}
      className="relative w-full h-0 overflow-hidden"
      style={{ 
        paddingBottom: getAspectRatio(),
        background: 'transparent' // Aseguramos que el contenedor principal sea transparente
      }}
      variants={containerVariants}
      initial="hidden"
      animate={controls}
    >
      <motion.div 
        className="absolute top-0 left-0 w-full h-full bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${imageSrc})`,
          backgroundSize: screenSize.deviceType === 'desktop' ? 'cover' : 'contain',
          backgroundColor: 'transparent', // Removemos el fondo negro
        }}
      >
        {isBackground && (
          <motion.div
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundColor: 'transparent', // Removemos el overlay oscuro
            }}
            variants={imageVariants}
          />
        )}

        {Object.entries(frases).map(([key, { 
          text,
          distanciaText, 
          style, 
          x, 
          y, 
          fontSize, 
          imgSrc, 
          imgWidth, 
          imgHeight, 
          ytSrc, 
          textbutton, 
          btnWidth, 
          btnHeight,
          opacity = 60,
          customStyles
        }]) => (
          <motion.div
            key={key}
            style={getPositionStyle(x, y, fontSize)}
            className={`absolute whitespace-nowrap opacity-${opacity} ${style || ''} ${getResponsiveClasses(customStyles)}`}
            variants={typingAnimation}
          >
            {Array.isArray(text) ? (
              text.map((t, index) => (
                <motion.div
                  key={`${key}-${index}`}
                  className={`flex flex-col items-start opacity-100 ${getResponsiveClasses(customStyles?.text)}`}
                  style={{
                    marginTop: index > 0 ? getResponsiveValue(distanciaText) : 0
                  }}
                >
                  <motion.span variants={textVariants}>{t}</motion.span>
                </motion.div>
              ))
            ) : (
              <motion.span
                variants={textVariants}
                className={`opacity-100 ${getResponsiveClasses(customStyles?.text)}`}
              >
                {text}
              </motion.span>
            )}
            {imgSrc && (
              <motion.img 
                src={imgSrc}
                alt={key} 
                style={getImageStyle(imgWidth, imgHeight)}
                className={`opacity-100 ${getResponsiveClasses(customStyles?.image)}`}
                variants={imageVariants}
              />
            )}
            {ytSrc && (
              <motion.iframe
                src={ytSrc}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={getIframeStyle(imgWidth, imgHeight)}
                className={`opacity-100 ${getResponsiveClasses(customStyles?.iframe)}`}
                variants={iframeVariants}
              />
            )}
            {textbutton && (
              <motion.button
                style={getButtonStyle(x, y, btnWidth, btnHeight, fontSize)}
                className={getResponsiveClasses(customStyles?.button)}
                onClick={onButtonClick}
                variants={buttonVariants}
              >
                {textbutton}
              </motion.button>
            )}
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default AnimatedSection;