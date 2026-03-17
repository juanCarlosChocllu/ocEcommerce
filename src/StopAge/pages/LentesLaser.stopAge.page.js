import React from 'react';
import AnimatedSection from '../../shared/components/Dynamic.shared';

const frases = {
  frase1: { 
    text: "La", 
    x: { mobile: 55, tablet: 55, desktop: 55 }, 
    y: { mobile: 38, tablet: 38, desktop: 38}, 
    fontSize: { mobile: 78, tablet: 78, desktop: 78 },
    opacity: 100,
    customStyles: {
      mobile: '',
      tablet: '',
      desktop: '',
      text: {
        mobile: 'font-now-thin text-white',
        tablet: 'font-now-thin text-white',
        desktop: 'font-now-thin text-white'
      }
    }
  },
  frase2: { 
    text: "tecnología de última", 
    x: { mobile: 61, tablet: 61, desktop: 61 }, 
    y: { mobile: 38, tablet: 38, desktop: 38 }, 
    fontSize: { mobile: 78, tablet: 78, desktop: 78 },
    opacity: 100,
    customStyles: {
      mobile: '',
      tablet: '',
      desktop: '',
      text: {
        mobile: 'font-now text-white',
        tablet: 'font-now text-white',
        desktop: 'font-now text-white'
      }
    }
  },
  frase3: { 
    text: "generación", 
    x: { mobile: 55, tablet: 55, desktop: 55 }, 
    y: { mobile: 47, tablet: 47, desktop: 47 }, 
    fontSize: { mobile: 78, tablet: 78, desktop:78 },
    opacity: 100,
    customStyles: {
      mobile: '',
      tablet: '',
      desktop: '',
      text: {
        mobile: 'font-now-thin text-white',
        tablet: 'font-now-thin text-white',
        desktop: 'font-now-thin text-white'
      }
    }
  },
  frase4: { 
    text: "nos permite", 
    x: { mobile: 78, tablet: 78, desktop: 78 }, 
    y: { mobile: 47, tablet: 47, desktop: 47 }, 
    fontSize: { mobile: 78, tablet: 78, desktop: 78 },
    opacity: 100,
    customStyles: {
      mobile: '',
      tablet: '',
      desktop: '',
      text: {
        mobile: 'font-now-thin text-white',
        tablet: 'font-now-thin text-white',
        desktop: 'font-now-thin text-white'
      }
    }
  },
  frase5: { 
    text: "controlar la luz infrarroja.",
    x: { mobile: 55, tablet: 55, desktop: 55 }, 
    y: { mobile: 56, tablet: 56, desktop: 56 }, 
    fontSize: { mobile: 78, tablet: 78, desktop: 78 },
    opacity: 100,
    customStyles: {
      mobile: '',
      tablet: '',
      desktop: '',
      text: {
        mobile: 'font-now-thin text-white',
        tablet: 'font-now-thin text-white',
        desktop: 'font-now-thin text-white'
      }
    }
  },
  frase6: { 
    text: "En nuestro laboratorio podemos", 
    x: { mobile: 55, tablet: 55, desktop: 55 }, 
    y: { mobile: 69, tablet: 69, desktop: 69 }, 
    fontSize: { mobile: 78, tablet: 78, desktop: 78 },
    opacity: 100,
    customStyles: {
      mobile: '',
      tablet: '',
      desktop: '',
      text: {
        mobile: 'font-now-thin text-white',
        tablet: 'font-now-thin text-white',
        desktop: 'font-now-thin text-white'
      }
    }
  },
  frase7: { 
    text: "desarrollar un", 
    x: { mobile: 55, tablet: 55, desktop: 55 }, 
    y: { mobile: 78, tablet: 78, desktop: 78 }, 
    fontSize: { mobile: 78, tablet: 78, desktop: 78 },
    opacity: 100,
    customStyles: {
      mobile: '',
      tablet: '',
      desktop: '',
      text: {
        mobile: 'font-now-thin text-white',
        tablet: 'font-now-thin text-white',
        desktop: 'font-now-thin text-white'
      }
    }
  },
  frase8: { 
    text: <strong>lente con</strong>, 
    x: { mobile: 81, tablet: 81, desktop: 81 }, 
    y: { mobile: 78, tablet: 78, desktop: 78 }, 
    fontSize: { mobile: 78, tablet: 78, desktop: 78},
    opacity: 100,
    customStyles: {
      mobile: '',
      tablet: '',
      desktop: '',
      text: {
        mobile: 'font-now-thin text-white',
        tablet: 'font-now-thin text-white',
        desktop: 'font-now-thin text-white'
      }
    }
  },
  frase9: { 
    text: <strong>protección total</strong>, 
    x: { mobile: 55, tablet: 55, desktop: 55 }, 
    y: { mobile: 86, tablet: 86, desktop: 86 }, 
    fontSize: { mobile: 78, tablet: 78, desktop: 78 },
    opacity: 100,
    customStyles: {
      mobile: '',
      tablet: '',
      desktop: '',
      text: {
        mobile: 'font-now-thin text-white',
        tablet: 'font-now-thin text-white',
        desktop: 'font-now-thin text-white'
      }
    }
  },
  frase10: { 
    text: "a los efectos", 
    x: { mobile: 85, tablet: 85, desktop: 85 }, 
    y: { mobile: 86, tablet: 86, desktop: 86 }, 
    fontSize: { mobile: 78, tablet: 78, desktop: 78 },
    opacity: 100,
    customStyles: {
      mobile: '',
      tablet: '',
      desktop: '',
      text: {
        mobile: 'font-now-thin text-white',
        tablet: 'font-now-thin text-white',
        desktop: 'font-now-thin text-white'
      }
    }
  },
  frase11: { 
    text: "nocivos del sol.", 
    x: { mobile: 55, tablet: 55, desktop: 55 }, 
    y: { mobile: 94, tablet: 94, desktop: 94 }, 
    fontSize: { mobile: 78, tablet: 78, desktop: 78 },
    opacity: 100,
    customStyles: {
      mobile: '',
      tablet: '',
      desktop: '',
      text: {
        mobile: 'font-now-thin text-white',
        tablet: 'font-now-thin text-white',
        desktop: 'font-now-thin text-white'
      }
    }
  },
  frase12: { 
    imgSrc: "/StopAge/LentesLaser/Lente.webp",
    x: { mobile: 103, tablet: 103, desktop: 103 }, 
    y: { mobile: 15, tablet: 15, desktop: 15 }, 
    imgWidth: { mobile: 900, tablet: 900, desktop: 900},  
    imgHeight: { mobile: 800, tablet: 800, desktop: 800 },
    opacity: 100,
    customStyles: {
      image: {
      mobile: '',
      tablet: '',
      desktop: '',
      }
    }
  }
};

function LentesLaser() {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <AnimatedSection
        frases={frases}
        imageSrc="/StopAge/LentesLaser/Laser.webp"
        isBackground={true}
      />
    </div>
  );
}

export default LentesLaser;