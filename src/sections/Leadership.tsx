import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { LinkedinIcon } from '../components/SocialIcons';

/**
 * HOW TO ADD REAL PHOTOS:
 * 1. Put your photo files in: dolohr/public/owners/
 *    e.g. public/owners/owner-1.jpg, public/owners/owner-2.jpg ...
 * 2. Update the `photo` field below to "/owners/owner-1.jpg" (etc).
 * That's it — no code changes needed beyond this file.
 */
const LEADERS = [
  {
    photo: '/owners/owner-1.jpg',
    name: 'Sureshkumar M',
    designation: 'Founder & CEO ',
    qualification: 'MBA',
    experience: '18+ Years',
    mobile: '+91 00000 00000',
    email: 'owner1@dolohr.com',
    linkedin: '#',
    bio: 'Sureshkumar Murugan is the Founder & CEO of XBOW Logistics Pvt. Ltd. and FreeLeft, driving AI-powered logistics innovation across India. With over 30 years of business leadership and expertise in logistics and supply chain management, he is committed to building smarter, faster, and more efficient logistics solutions.',
  },
  {
    photo: '/owners/owner-2.jpg',
    name: 'Manikandan KR',
    designation: 'Co-Founder & Director of Operations',
    qualification: 'MBA',
    experience: '18+ Years',
    mobile: '+91 00000 00000',
    email: 'owner2@dolohr.com',
    linkedin: '#',
    bio: 'Manikandan KR is a Technical Specialist with expertise in ServiceNow, IT Asset Management (ITAM), HAM, CMDB, Order Management, and IT Service Management. Based in Madurai, he is passionate about optimizing IT operations, managing enterprise assets, and delivering efficient technology solutions. He is currently open to new career opportunities in ITSM and enterprise service management.',
  },
  {
    photo: '/owners/owner-3.jpg',
    name: 'Palanivelu N',
    designation: 'Co-Founder & Head of Business Development',
    qualification: 'MBA',
    experience: '16+ Years',
    mobile: '+91 00000 00000',
    email: 'owner3@dolohr.com',
    linkedin: '#',
    bio: 'Palanivel N is a Banking & Finance professional with 16+ years of experience in banking, microfinance, and HR consulting. As the Co-Founder of DOLO HR Consultancy Services, he is dedicated to delivering trusted recruitment and workforce solutions while driving sustainable business growth.',
  },
  {
    photo: '/owners/owner-4.jpg',
    name: 'Harikrishnan V',
    designation: 'Co-Founder & Head of Operations',
    qualification: 'Marine Engineering & MBA',
    experience: '11+ Years',
    mobile: '+91 00000 00000',
    email: 'owner4@dolohr.com',
    linkedin: '#',
    bio: 'Harikrishnan V is a banking professional with over 11 years of experience in the banking and financial services sector. He combines extensive industry expertise with strong business acumen, delivering customer-focused financial solutions and operational excellence.',
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-24 lg:py-32 bg-paper">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-16"
        >
          <div className="file-tab mb-5">Leadership File</div>
          <h2 className="font-display text-4xl lg:text-5xl leading-tight text-ink">
            The people behind the placements.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEADERS.map((leader, i) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="dossier-card rounded-sm p-6 flex flex-col hover:-translate-y-1.5 transition-transform duration-300"
            >
              <div className="w-full aspect-square rounded-sm overflow-hidden bg-ink/5 border border-ink/10 mb-5">
                <img
                  src={leader.photo}
                  alt={leader.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                    e.currentTarget.parentElement?.classList.add(
                      'flex', 'items-center', 'justify-center'
                    );
                    const fallback = document.createElement('span');
                    fallback.textContent = leader.name.split(' ').map((n) => n[0]).join('');
                    fallback.className = 'font-display text-3xl text-ink/30';
                    e.currentTarget.parentElement?.appendChild(fallback);
                  }}
                />
              </div>

              <h3 className="font-display text-xl text-ink">{leader.name}</h3>
              <div className="text-xs text-brass font-medium mt-1">{leader.designation}</div>

              <div className="mt-3 text-xs text-ink/55 space-y-0.5">
                <div>{leader.qualification}</div>
                <div>{leader.experience} Experience</div>
              </div>

              <p className="text-sm text-ink/65 leading-relaxed mt-4 flex-1">{leader.bio}</p>

              <div className="mt-5 pt-4 border-t border-ink/10 flex items-center gap-4 text-ink/50">
                <a href={`tel:${leader.mobile}`} aria-label="Call" className="hover:text-brass transition-colors">
                  <Phone size={16} />
                </a>
                <a href={`mailto:${leader.email}`} aria-label="Email" className="hover:text-brass transition-colors">
                  <Mail size={16} />
                </a>
                <a href={leader.linkedin} aria-label="LinkedIn" className="hover:text-brass transition-colors">
                  <LinkedinIcon size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
