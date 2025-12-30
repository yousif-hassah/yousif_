// // import gsap from "gsap";
// // import { SplitText } from "gsap/SplitText";
// // document.addEventListener("DOMContentLoaded", ()=>{
// // gsap.registerPlugin (SplitText);
// document.addEventListener("DOMContentLoaded", () => {
//   gsap.registerPlugin(SplitText);
// const splitTextIntoLines=(selector, options = {} ) => {
// const defaults = {
// type: "lines",
// mask: "lines",
// linesClass: "line",
// ...options,
// };
// return SplitText.create(selector, defaults);
// };
// splitTextIntoLines(".preloader-copy p");
// splitTextIntoLines(".preloader-counter p");
// gsap.set(["nav", ".hero-img", ".hero-content"], { y: "35svh",
// });



// const animateCounter=(selector, duration = 5, delay = 0) => {
// const counterElement=document.querySelector(selector);
// let currentValue = 0;
// const updateInterval = 200;
// const maxDuration = duration*1000;
// const startTime=Date.now();

// setTimeout(() =>{
// const updateCounter = ()=>{
// const elapsedTime = Date.now() - startTime;
// const progress=elapsedTime / maxDuration;

// if (currentValue < 100 && elapsedTime < maxDuration) {
// const target = Math.floor(progress * 100);
// const jump=Math.floor(Math.random() * 25) + 5;
// currentValue = Math.min(currentValue+jump, target, 100);
// counterElement.textContent=currentValue.toString().padStart (2, "0");
// setTimeout(updateCounter, updateInterval+Math.random() *
// 100);
// } else {
// counterElement.textContent = "100";
// }
// };



// updateCounter();
// }, delay* 1000);
// }

// animateCounter(".preloader-counter p", 4.5, 2);
// const tl=gsap.timeline();
// tl.to([".preloader-copy pline", "preloader-counter pline"], {
// y: "0%",
// duration: 1,
// stagger: 0.075,
// ease: "power3.out",
// delay: 1,
// }).to(
// ".preloader-revealer",
// {
// scale: 0.1,
// duration: 0.75,
// ease: "power2.out",
// },
// "<"
// )
// .to(".preloader-revealer", {
// scale: 0.25,
// duration: 1,
// ease: "power3.out",
// })
// .to(".preloader-revealer", {
// scale: 0.5,
// duration: 0.75,
// ease: "power3.out",
// })
// .to(".preloader-revealer", {
// scale: 0.75,
// duration: 0.5,
// ease: "power2.out",
// })
// .to(".preloader-revealer", {
// scale: 1,
// duration: 1,
// ease: "power3.out",
// })

// .to(
// ".preloader",
// {
// clipPath: "polygon (0% 0%, 100% 0%, 100% 0%, 0% 0%)",
// duration: 1.25,
// ease: "power3.out",
// },
// "-=1"
// )
// .to(
// ["nav", ".hero-img", ".hero-content"],
// {
// y: "0%",
// duration: 1.25,
// ease: "power3.out",
// },
// "<"
// );

// });











// document.addEventListener("DOMContentLoaded", () => {
//   gsap.registerPlugin(SplitText);

//   const splitTextIntoLines = (selector) => {
//     return new SplitText(selector, { type: "lines", linesClass: "line" });
//   };

//   splitTextIntoLines(".preloader-copy p");
//   splitTextIntoLines(".preloader-counter p");

// gsap.set(["nav", ".hero-img", ".hero-content"], { y: "100svh" });


//   // Counter
//   const animateCounter = (selector, duration = 4, delay = 0) => {
//     const counterElement = document.querySelector(selector);
//     let currentValue = 0;

//     setTimeout(() => {
//       const startTime = Date.now();
//       const update = () => {
//         const progress = Math.min((Date.now() - startTime) / (duration * 1000), 1);
//         const targetValue = Math.floor(progress * 100);

//         const jump = Math.floor(Math.random() * 25) + 5;
//         currentValue = Math.min(currentValue + jump, targetValue, 100);

//         counterElement.textContent = currentValue.toString().padStart(2, "0");

//         if (currentValue < 100) {
//           setTimeout(update, 90 + Math.random() * 80);
//         }
//       };

//       update();
//     }, delay * 1000);
//   };

//   animateCounter(".preloader-counter p", 4.5, 1.5);

//   // Timeline
//   const tl = gsap.timeline();

//   tl.to([".preloader-copy .line", ".preloader-counter .line"], {
//     y: "0%",
//     duration: 1,
//     stagger: 0.08,
//     ease: "power3.out",
//     delay: 1,
//   })
//     .to(
//       ".preloader-revealer",
//       { scale: 1, duration: 1.2, ease: "power2.out" },
//       "<"
//     )
//     .to(".preloader", {
//       clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
//       duration: 1.25,
//       ease: "power3.out",
//     })
//    .to(["nav", ".hero-img", ".hero-content"], {
//   y: "0%",
//   duration: 1.5,
//   ease: "power3.out"
// }, "-=1")

// });

// تبدأ الصفحة والعناصر تحت الشاشة (ستصعد للأعلى بعد التحميل)
// gsap.set(["nav", ".hero-img", ".hero-content"], { y: "100svh" });

// document.addEventListener("DOMContentLoaded", () => {
//   gsap.registerPlugin(SplitText);

//   // تقسيم النصوص
//   new SplitText(".preloader-copy p", { type: "lines", linesClass: "line" });
//   new SplitText(".preloader-counter p", { type: "lines", linesClass: "line" });

//   const counterElement = document.querySelector(".preloader-counter p");

//   // دالة العدّاد + بدء الحركة مباشرة بدون فاصل
//   function animateCounter(selector, duration = 4.5, delay = 1.5, onUpdate, onComplete) {
//     let currentValue = 0;
//     const startTime = Date.now();

//     setTimeout(() => {
//       const update = () => {
//         const progress = Math.min((Date.now() - startTime) / (duration * 1000), 1);
//         const targetValue = Math.floor(progress * 100);
//         const jump = Math.floor(Math.random() * 20) + 3;
//         currentValue = Math.min(currentValue + jump, targetValue, 100);
//         counterElement.textContent = currentValue.toString().padStart(2, "0");

//         if (onUpdate) onUpdate(progress);

//         if (currentValue < 100) {
//           setTimeout(update, 80 + Math.random() * 60);
//         } else {
//           counterElement.textContent = "100";
//           if (onComplete) onComplete();
//         }
//       };
//       update();
//     }, delay * 1000);
//   }

//   // تشغيل الأنيميشن الرئيسي
//   function startMainAnimation() {
//     const tl = gsap.timeline();

//     tl.to([".preloader-copy .line", ".preloader-counter .line"], {
//       y: "0%",
//       duration: 1,
//       stagger: 0.08,
//       ease: "power3.out",
//     })
//       .to(".preloader-revealer", { scale: 1, duration: 1, ease: "power2.out" }, "<")
//       .to(".preloader", {
//         clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
//         duration: 1,
//         ease: "power3.out",
//       })
//       // 🔼 الآن الصفحة تصعد من الأسفل للأعلى بدون أي فاصل
//       .to(
//         ["nav", ".hero-img", ".hero-content"],
//         { y: "0%", duration: 1.8, ease: "power3.out" },
//         "<" // يبدأ فوراً مع إغلاق الـ preloader
//       );
//   }

//   // العدّاد ثم الحركة بدون فاصل زمني
//   animateCounter(".preloader-counter p", 4.5, 1.5, null, startMainAnimation);
// });





// gsap.set(["nav", ".hero-img", ".hero-content"], { y: "100vh", opacity: 0 });

// document.addEventListener("DOMContentLoaded", () => {
//   gsap.registerPlugin(SplitText);

//   // تقسيم النصوص
//   new SplitText(".preloader-copy p", { type: "lines", linesClass: "line" });
//   new SplitText(".preloader-counter p", { type: "lines", linesClass: "line" });

//   const counterElement = document.querySelector(".preloader-counter p");

//   // عدّاد بسيط
//   function animateCounter(duration = 4.5, delay = 1.5, onComplete) {
//     let currentValue = 0;
//     const startTime = Date.now() + delay * 1000;

//     const update = () => {
//       const progress = Math.min((Date.now() - startTime) / (duration * 1000), 1);
//       const target = Math.floor(progress * 100);
//       const jump = Math.floor(Math.random() * 12) + 5;

//       currentValue = Math.min(currentValue + jump, target, 100);
//       counterElement.textContent = String(currentValue).padStart(2, "0");

//       if (currentValue < 100) {
//         setTimeout(update, 80);
//       } else {
//         counterElement.textContent = "100";
//         if (onComplete) onComplete();
//       }
//     };

//     setTimeout(update, delay * 1000);
//   }

//   function startMainAnimation() {
//     const tl = gsap.timeline();

//     // حركة ظهور النصوص
//     tl.to([".preloader-copy .line", ".preloader-counter .line"], {
//       y: "0%",
//       opacity: 1,
//       duration: 1,
//       stagger: 0.08,
//       ease: "power3.out",
//     })

//     // تغليف اللون
//     .to(".preloader-revealer", {
//       scale: 1,
//       duration: 1,
//       ease: "power2.out",
//     })

//     // اختفاء preloader تدريجيًا مع نزول العناصر بسلاسة
//     .to(".preloader", {
//       opacity: 0,
//       duration: 1.2,
//       ease: "power3.out",
//       onComplete: () => {
//         // بعد الاختفاء، نمنع أي تأثير للـ preloader
//         document.querySelector(".preloader").style.display = "none";
//       },
//     }, "-=0.8") // يبدأ قبل نهاية تغليف اللون قليلاً للحصول على انسيابية

//     .to(["nav", ".hero-img", ".hero-content"], {
//       y: "0",
//       opacity: 1,
//       duration: 1.8,
//       ease: "expo.out",
//       stagger: 0.15,
//     }, "<"); // "<" لتزامن البداية مع اختفاء الـ preloader
//   }

//   animateCounter(4.5, 1.5, startMainAnimation);
// });








      gsap.set(["nav", ".hero-img", ".hero-content"], { y: "100vh", opacity: 0 });

      document.addEventListener("DOMContentLoaded", () => {
        gsap.registerPlugin(SplitText, ScrollTrigger);

        // تقسيم النصوص
        new SplitText(".preloader-copy p", { type: "lines", linesClass: "line" });
        new SplitText(".preloader-counter p", { type: "lines", linesClass: "line" });

        const counterElement = document.querySelector(".preloader-counter p");

        // عدّاد بسيط
        function animateCounter(duration = 4.5, delay = 1.5, onComplete) {
          let currentValue = 0;
          const startTime = Date.now() + delay * 1000;

          const update = () => {
            const progress = Math.min((Date.now() - startTime) / (duration * 1000), 1);
            const target = Math.floor(progress * 100);
            const jump = Math.floor(Math.random() * 12) + 5;

            currentValue = Math.min(currentValue + jump, target, 100);
            counterElement.textContent = String(currentValue).padStart(2, "0");

            if (currentValue < 100) {
              setTimeout(update, 80);
            } else {
              counterElement.textContent = "100";
              if (onComplete) onComplete();
            }
          };

          setTimeout(update, delay * 1000);
        }

        function startMainAnimation() {
          const tl = gsap.timeline();

          // حركة ظهور النصوص
          tl.to([".preloader-copy .line", ".preloader-counter .line"], {
            y: "0%",
            opacity: 1,
            duration: 1,
            stagger: 0.08,
            ease: "power3.out",
          })

          // تغليف اللون
          .to(".preloader-revealer", {
            scale: 1,
            duration: 1,
            ease: "power2.out",
          })

          // اختفاء preloader تدريجيًا مع نزول العناصر بسلاسة
          .to(".preloader", {
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            onComplete: () => {
              document.querySelector(".preloader").style.display = "none";
            },
          }, "-=0.8")

          .to(["nav", ".hero-img", ".hero-content"], {
            y: "0",
            opacity: 1,
            duration: 1.8,
            ease: "expo.out",
            stagger: 0.15,
          }, "<");
        }

        animateCounter(4.5, 1.5, startMainAnimation);

        // Scroll animations للصفحات الجديدة
        gsap.utils.toArray('.about-section, .projects-section').forEach(section => {
          gsap.from(section.querySelector('h1'), {
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
          });
        });

        // Project cards animation
        gsap.utils.toArray('.project-card').forEach((card, index) => {
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
            },
            y: 60,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power2.out"
          });
        });

        // Navigation scroll effect
        let lastScroll = 0;
        const nav = document.querySelector('nav');
        
        window.addEventListener('scroll', () => {
          const currentScroll = window.pageYOffset;
          
          if (currentScroll > 100) {
            nav.classList.add('scrolled');
          } else {
            nav.classList.remove('scrolled');
          }
          
          lastScroll = currentScroll;
        });

        // Smooth scroll للروابط
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
          anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
              target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              });
            }
          });
        });

        // Contact form handler
        const contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', function(e) {
          e.preventDefault();
          
          // هنا يمكنك إضافة كود إرسال الفورم
          const formData = new FormData(contactForm);
          const data = Object.fromEntries(formData);
          
          console.log('Form submitted:', data);
          
          // Reset form
          contactForm.reset();
          
          // Show success message
          alert('Thank you for your message! We will get back to you soon.');
        });
      });