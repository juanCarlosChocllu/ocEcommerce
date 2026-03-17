import React from 'react';
import AnimatedSection from '../../shared/components/Dynamic.shared';

const frases = {
    
    frase1: { 
        imgSrc: '/BlueClarity/Banner.webp',
        x: { mobile: 56.5, tablet: 56.5, desktop: 56.5},
        y: { mobile: 6, tablet: 6, desktop:  6 }, 
        imgWidth: { mobile: 200, tablet: 200, desktop: 200 },
        imgHeight: { mobile: 130, tablet: 130, desktop: 130 },
        opacity: 100,
        customStyles: {
            image: {
            mobile: '',
            tablet: '',
            desktop: '',
            }
        }
    },
    frase2: { 
        imgSrc: '/BlueClarity/Lentes1/Lente.webp',
        x: { mobile: 65, tablet: 65, desktop: 65},
        y: { mobile: 10, tablet: 10, desktop:  10 }, 
        imgWidth: { mobile: 830, tablet: 830, desktop: 830 },
        imgHeight: { mobile: 840, tablet: 840, desktop: 840 },
        opacity: 100,
        customStyles: {
            image: {
            mobile: '',
            tablet: '',
            desktop: '',
            }
        }
    },
    frase3: { 
        imgSrc: '/BlueClarity/Lentes1/Flecha.webp',
        x: { mobile: 110, tablet: 110, desktop: 110},
        y: { mobile: 25, tablet: 25, desktop:  25 }, 
        imgWidth: { mobile: 160, tablet: 160, desktop: 160 },
        imgHeight: { mobile: 90, tablet: 90, desktop: 90 },
        opacity: 100,
        customStyles: {
            image: {
            mobile: '',
            tablet: '',
            desktop: '',
            }
        }
    },
    frase4: { 
        imgSrc: '/BlueClarity/Lentes1/Flecha.webp',
        x: { mobile: 102, tablet: 102, desktop: 102},
        y: { mobile: 30, tablet: 30, desktop:  30 }, 
        imgWidth: { mobile: 160, tablet: 160, desktop: 160 },
        imgHeight: { mobile: 90, tablet: 90, desktop: 90 },
        opacity: 100,
        customStyles: {
            image: {
            mobile: '',
            tablet: '',
            desktop: '',
            }
        }
    },
    frase5: { 
        imgSrc: '/BlueClarity/Lentes1/Flecha.webp',
        x: { mobile: 94, tablet: 94, desktop: 94},
        y: { mobile: 35, tablet: 35, desktop:  35 }, 
        imgWidth: { mobile: 160, tablet: 160, desktop: 160 },
        imgHeight: { mobile: 90, tablet: 90, desktop: 90 },
        opacity: 100,
        customStyles: {
            image: {
            mobile: '',
            tablet: '',
            desktop: '',
            }
        }
    },
    frase6: { 
        imgSrc: '/BlueClarity/Lentes1/Flecha.webp',
        x: { mobile: 79, tablet: 79, desktop: 79},
        y: { mobile: 46, tablet: 46, desktop:  46 }, 
        imgWidth: { mobile: 160, tablet: 160, desktop: 160 },
        imgHeight: { mobile: 90, tablet: 90, desktop: 90 },
        opacity: 100,
        customStyles: {
            image: {
            mobile: '',
            tablet: '',
            desktop: '',
            }
        }
    },
    frase7: { 
        imgSrc: '/BlueClarity/Lentes1/Flecha.webp',
        x: { mobile: 64, tablet: 64, desktop: 64},
        y: { mobile: 56, tablet: 56, desktop:  56 }, 
        imgWidth: { mobile: 160, tablet: 160, desktop: 160 },
        imgHeight: { mobile: 90, tablet: 90, desktop: 90 },
        opacity: 100,
        customStyles: {
            image: {
            mobile: '',
            tablet: '',
            desktop: '',
            }
        }
    },
    frase8: { 
        imgSrc: '/BlueClarity/Lentes1/Celeste.webp',
        x: { mobile: 110, tablet: 110, desktop: 110},
        y: { mobile: 47, tablet: 47, desktop:  47 }, 
        imgWidth: { mobile: 760, tablet: 760, desktop: 760 },
        imgHeight: { mobile: 460, tablet: 460, desktop: 460 },
        opacity: 100,
        customStyles: {
            image: {
            mobile: '',
            tablet: '',
            desktop: '',
            }
        }
    },
    frase9: {
        text: "LUZ AZUL-TURQUESA ESENCIAL", 
        x: { mobile: 113, tablet: 113, desktop: 113}, 
        y: { mobile: 52, tablet: 52, desktop:  52}, 
        fontSize: { mobile: 50, tablet: 50, desktop: 50},
        opacity: 100,
        customStyles: {
            mobile: '',
            tablet: '',
            desktop: '',
            text: {
                mobile: 'font-now-bold text-white',
                tablet: 'font-now-bold text-white',
                desktop: 'font-now-bold text-white'
            }
        }
    },
    frase10: {
        text: "Blu Clarity permite la entrada la ",
        x: { mobile: 114, tablet: 114, desktop: 114}, 
        y: { mobile: 60, tablet: 60, desktop:  60}, 
        fontSize: { mobile: 45, tablet: 45, desktop: 45},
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
    frase11: {
        text: "luz azul-turquesa esencial, que",
        x: { mobile: 115, tablet: 115, desktop: 115}, 
        y: { mobile: 66, tablet: 66, desktop: 66}, 
        fontSize: { mobile: 45, tablet: 45, desktop: 45},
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
    frase12: {
        text: "ayuda en el bienestar general,",
        x: { mobile: 115, tablet: 115, desktop: 115}, 
        y: { mobile: 72, tablet: 72, desktop:  72}, 
        fontSize: { mobile: 45, tablet: 45, desktop: 45},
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
    frase13: {
        text: "regula el ciclo del sueño, el", 
        x: { mobile: 116, tablet: 116, desktop: 116}, 
        y: { mobile: 78, tablet: 78, desktop:  78}, 
        fontSize: { mobile: 45, tablet: 45, desktop: 45},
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
    frase14: {
        text: "desempeño cognitivo e incluso", 
        x: { mobile: 114.5, tablet: 114.5, desktop: 114.5}, 
        y: { mobile: 84, tablet: 84, desktop:  84}, 
        fontSize: { mobile: 45, tablet: 45, desktop: 45},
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
    frase15: {
        text: "dispara el reflejo pupilar.", 
        x: { mobile: 117, tablet: 117, desktop: 117}, 
        y: { mobile: 89, tablet: 89, desktop:  89}, 
        fontSize: { mobile: 45, tablet: 45, desktop: 45},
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
    frase16: {
        text: "LUZ AZUL TURQUESA", 
        x: { mobile: 85, tablet: 85, desktop: 85}, 
        y: { mobile: 8, tablet: 8, desktop:  8}, 
        fontSize: { mobile: 90, tablet: 90, desktop: 90},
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
};


function LentesUno() {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <AnimatedSection
        frases={frases}
        imageSrc="/BlueClarity/Lentes1/Fondo.webp"
        isBackground={true}
      />
    </div>
  );
}

export default LentesUno;