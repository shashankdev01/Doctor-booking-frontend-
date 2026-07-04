import doc1 from './Doc1.png';
import doc2 from './Doc2.png';
import doc3 from './Doc3.png';
import doc4 from './Doc4.png';
import doc5 from './Doc5.png';
import doc6 from './Doc6.png';
import doc7 from './Doc7.png';
import doc8 from './Doc8.png';
import doc9 from './Doc9.png';
import doc10 from './Doc10.png';
import general from './GeneralPhysician.jpg';
import cardio from './cardiologist.jpg';
import dermato from './dermalogist.jpg';
import pedriatic from './pediatrician.jpg';
import ortho from './ortopedist.jpg';
import gyne from './gynecology.jpg';
import neuro from './neurologist.jpg';
import psych from './psychologist.jpg';


 

export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. John Smith',
        specialty: 'Cardiologist',
        experience: 15,
        rating: 4.8,    
        image: doc1,
        degree: 'MBBS, MD - Cardiology',
        about: 'Dr. John Smith is a highly experienced cardiologist with over 15 years of practice in treating heart-related conditions. He is known for his compassionate care and expertise in advanced cardiac procedures.',
        fees: 3500,
        address: {
            lane1: '123 Heartbeat Lane',
            lane2: 'Suite 200',
            city: 'New York',
            state: 'NY',
            zip: '10001'
        }
    },  
    {
        _id: 'doc2',
        name: 'Dr. Emily Johnson',
        specialty: 'Dermatologist',
        experience: 10,
        rating: 4.6,
        image: doc2,
        degree: 'MBBS, MD - Dermatology',
        about: 'Dr. Emily Johnson specializes in skin health and cosmetic dermatology. With a decade of experience, she provides personalized treatment plans for various skin conditions and aesthetic concerns.',
        fees: 2500,
        address: {
            lane1: '456 Skin Care Blvd',
            lane2: 'Floor 3',
            city: 'Los Angeles',
            state: 'CA',
            zip: '90001'
        }
    },
    {
        _id: 'doc3',
        name: 'Dr. Michael Lee',
        specialty: 'Pediatrician',
        experience: 8,
        rating: 4.9,
        image: doc3,
        degree: 'MBBS, MD - Pediatrics',
        about: 'Dr. Michael Lee is a dedicated pediatrician committed to the health and well-being of children. He has extensive experience in managing common childhood illnesses and promoting preventive care.',
        fees: 2000,
        address: {
            lane1: '789 Child Health St',
            lane2: 'Building A',
            city: 'Chicago',
            state: 'IL',
            zip: '60601'
        }
    },
    {
        _id: 'doc4',
        name: 'Dr. Sarah Williams',
        specialty: 'Orthopedic Surgeon',
        experience: 12,
        rating: 4.7,
        image: doc4,
        degree: 'MBBS, MS - Orthopedics',
        about: 'Dr. Sarah Williams is an experienced orthopedic surgeon specializing in joint replacement and sports injuries. She is dedicated to helping patients regain mobility and improve their quality of life.',
        fees: 4000,
        address: {
            lane1: '321 Bone Care Ave',
            lane2: 'Suite 150',
            city: 'Houston',
            state: 'TX',
            zip: '77001'
        }

    },
    {
        _id: 'doc5',
        name: 'Dr. David Brown',
        specialty: 'Neurologist',
        experience: 14,
        rating: 4.5,
        image: doc5,
        degree: 'MBBS, MD - Neurology',
        about: 'Dr. David Brown is a skilled neurologist with expertise in diagnosing and treating neurological disorders. He is committed to providing comprehensive care for patients with conditions affecting the brain and nervous system.',
        fees: 4500,
        address: {
            lane1: '654 Brain Health Rd',
            lane2: 'Floor 5',
            city: 'Miami',
            state: 'FL',
            zip: '33101'
        }
    },
    {
        _id: 'doc6',
        name: 'Dr. Linda Davis',
        specialty: 'Gynecologist',
        experience: 11,
        rating: 4.8,
        image: doc6,
        degree: 'MBBS, MD - Gynecology',
        about: 'Dr. Linda Davis is a compassionate gynecologist dedicated to women\'s health. With over a decade of experience, she provides comprehensive care ranging from routine check-ups to complex gynecological procedures.',
        fees: 3000,
        address: {
            lane1: '987 Women\'s Health St',
            lane2: 'Suite 250',
            city: 'San Francisco',
            state: 'CA',
            zip: '94101'
        }
    }, 
    {
        _id: 'doc7',
        name: 'Dr. James Wilson',
        specialty: 'Psychiatrist',
        experience: 9,
        rating: 4.6,
        image: doc7,
        degree: 'MBBS, MD - Psychiatry',
        about: 'Dr. James Wilson is a dedicated psychiatrist specializing in mental health disorders. He is committed to providing empathetic care and evidence-based treatments to help patients achieve mental wellness.',
        fees: 3500,
        address: {
            lane1: '159 Mind Care Blvd',
            lane2: 'Floor 2',
            city: 'Seattle',
            state: 'WA',
            zip: '98101'
        }
    }, 
    {
        _id: 'doc8',
        name: 'Dr. Karen Martinez',
        specialty: 'Ophthalmologist',
        experience: 13,
        rating: 4.9,
        image: doc8,
        degree: 'MBBS, MS - Ophthalmology',
        about: 'Dr. Karen Martinez is an experienced ophthalmologist specializing in eye care and vision correction. She is dedicated to providing advanced treatments for various eye conditions and improving patients\' visual health.',
        fees: 3200,
        address: {
            lane1: '753 Vision Care Rd',
            lane2: 'Suite 300',
            city: 'Boston',
            state: 'MA',
            zip: '02101'
        }
    },
    {
        _id: 'doc9',
        name: 'Dr. Robert Garcia',
        specialty: 'ENT Specialist',
        experience: 10,
        rating: 4.7,    
        image: doc9,
        degree: 'MBBS, MS - ENT',
        about: 'Dr. Robert Garcia is a skilled ENT specialist with expertise in treating ear, nose, and throat disorders. He is committed to providing comprehensive care for patients of all ages.',
        fees: 2800,
        address: {
            lane1: '852 Ear Nose Throat St',
            lane2: 'Building B',
            city: 'Denver',
            state: 'CO',
            zip: '80201'
        }
    },
    {
        _id: 'doc10',
        name: 'Dr. Susan Rodriguez',
        specialty: 'Gastroenterologist',
        experience: 12,
        rating: 4.8,
        image: doc10,
        degree: 'MBBS, MD - Gastroenterology',
        about: 'Dr. Susan Rodriguez is an experienced gastroenterologist specializing in digestive health. She provides personalized treatment plans for various gastrointestinal conditions and promotes overall gut wellness.',
        fees: 3800,
        address: {
            lane1: '147 Digestive Health Ave',
            lane2: 'Suite 400',
            city: 'Atlanta',
            state: 'GA',
            zip: '30301'
        }
    },
     {
        _id: 'doc11',
        name: 'Dr. David Rodriguez',
        specialty: 'Gastroenterologist',
        experience: 12,
        rating: 4.8,
        image: doc7,
        degree: 'MBBS, MD - Gastroenterology',
        about: 'Dr. Susan Rodriguez is an experienced gastroenterologist specializing in digestive health. She provides personalized treatment plans for various gastrointestinal conditions and promotes overall gut wellness.',
        fees: 3800,
        address: {
          
            lane1: '150 Digestive Health Ave',
            lane2: 'Suite 400',
            city: 'Atlanta',
            state: 'GA',
            zip: '30301'
        }
    },
    {
        _id: 'doc12',
        name: 'Dr. John Smith',
        specialty: 'Physician',
        experience: 18,
        rating: 4.9,    
        image: general,
        degree: 'MBBS, MD -Gneral Medicine',
        about: 'Dr. John Smith is a highly experienced cardiologist with over 15 years of practice in treating heart-related conditions. He is known for his compassionate care and expertise in advanced cardiac procedures.',
        fees: 3500,
        address: {
            lane1: '123 Heartbeat Lane',
            lane2: 'Suite 200',
            city: 'New York',
            state: 'NY',
            zip: '10001'
        }
    },  
    {
  _id: 'doc13',
  name: 'Dr. Emily Carter',
  specialty: 'Cardiologist',
  experience: 15,
  rating: 4.8,
  image: general,
  degree: 'MBBS, MD - Cardiology',
  about: 'Dr. Emily Carter specializes in advanced cardiac treatments and preventive heart care with over 15 years of experience.',
  fees: 4000,
  address: {
    lane1: '45 Wellness Street',
    lane2: 'Block B',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90001'
  }
},
{
  _id: 'doc14',
  name: 'Dr. Michael Brown',
  specialty: 'Dermatologist',
  experience: 12,
  rating: 4.6,
  image: general,
  degree: 'MBBS, MD - Dermatology',
  about: 'Dr. Michael Brown is known for his expertise in skin care treatments and cosmetic dermatology.',
  fees: 2500,
  address: {
    lane1: '78 Skin Care Ave',
    lane2: 'Floor 3',
    city: 'Chicago',
    state: 'IL',
    zip: '60007'
  }
},
{
  _id: 'doc15',
  name: 'Dr. Sophia Williams',
  specialty: 'Pediatrician',
  experience: 10,
  rating: 4.7,
  image: general,
  degree: 'MBBS, MD - Pediatrics',
  about: 'Dr. Sophia provides dedicated healthcare services for infants and children.',
  fees: 2000,
  address: {
    lane1: '22 Kids Health Rd',
    lane2: 'Suite 10',
    city: 'Houston',
    state: 'TX',
    zip: '77001'
  }
},
{
  _id: 'doc16',
  name: 'Dr. James Anderson',
  specialty: 'Orthopedic',
  experience: 20,
  rating: 4.9,
  image: general,
  degree: 'MBBS, MS - Orthopedics',
  about: 'Dr. James Anderson specializes in bone and joint treatments with over 20 years of experience.',
  fees: 4500,
  address: {
    lane1: '90 Bone Care Blvd',
    lane2: 'Unit 5',
    city: 'Phoenix',
    state: 'AZ',
    zip: '85001'
  }
},
{
  _id: 'doc17',
  name: 'Dr. Olivia Martinez',
  specialty: 'Neurologist',
  experience: 14,
  rating: 4.8,
  image: general,
  degree: 'MBBS, DM - Neurology',
  about: 'Dr. Olivia is experienced in diagnosing and treating neurological disorders.',
  fees: 5000,
  address: {
    lane1: '12 Brain Health Way',
    lane2: 'Suite 8',
    city: 'Philadelphia',
    state: 'PA',
    zip: '19019'
  }
},
{
  _id: 'doc18',
  name: 'Dr. Daniel Lee',
  specialty: 'ENT Specialist',
  experience: 11,
  rating: 4.5,
  image: general,
  degree: 'MBBS, MS - ENT',
  about: 'Dr. Daniel Lee provides comprehensive care for ear, nose, and throat conditions.',
  fees: 2300,
  address: {
    lane1: '33 ENT Plaza',
    lane2: 'Room 12',
    city: 'San Antonio',
    state: 'TX',
    zip: '78201'
  }
},
{
  _id: 'doc19',
  name: 'Dr. Ava Thomas',
  specialty: 'Gynecologist',
  experience: 16,
  rating: 4.9,
  image: general,
  degree: 'MBBS, MD - Gynecology',
  about: 'Dr. Ava Thomas offers expert care in women’s health and maternity services.',
  fees: 3800,
  address: {
    lane1: '56 Women Care St',
    lane2: 'Block C',
    city: 'San Diego',
    state: 'CA',
    zip: '92101'
  }
},
{
  _id: 'doc20',
  name: 'Dr. William Harris',
  specialty: 'Psychiatrist',
  experience: 13,
  rating: 4.7,
  image: general,
  degree: 'MBBS, MD - Psychiatry',
  about: 'Dr. William focuses on mental health treatments and counseling services.',
  fees: 3000,
  address: {
    lane1: '11 Mind Wellness Ave',
    lane2: 'Suite 15',
    city: 'Dallas',
    state: 'TX',
    zip: '75001'
  }
},
{
  _id: 'doc21',
  name: 'Dr. Isabella Clark',
  specialty: 'Oncologist',
  experience: 17,
  rating: 4.8,
  image: general,
  degree: 'MBBS, DM - Oncology',
  about: 'Dr. Isabella specializes in cancer diagnosis and advanced treatment therapies.',
  fees: 6000,
  address: {
    lane1: '99 Cancer Care Blvd',
    lane2: 'Unit 7',
    city: 'San Jose',
    state: 'CA',
    zip: '95101'
  }
},
{
  _id: 'doc22',
  name: 'Dr. Ethan Walker',
  specialty: 'General Physician',
  experience: 9,
  rating: 4.6,
  image: general,
  degree: 'MBBS, MD - General Medicine',
  about: 'Dr. Ethan Walker provides primary healthcare and routine medical consultations.',
  fees: 1800,
  address: {
    lane1: '44 Health First Rd',
    lane2: 'Suite 3',
    city: 'Austin',
    state: 'TX',
    zip: '73301'
  }
},
{
  _id: 'doc23',
  name: 'Dr. Emily Carter',
  specialty: 'Cardiologist',
  experience: 14,
  rating: 4.8,
  image: general,
  degree: 'MBBS, MD - Cardiology',
  about: 'Dr. Emily Carter specializes in heart disease prevention and advanced cardiac procedures with over 14 years of experience.',
  fees: 4000,
  address: {
    lane1: '45 Heart Care Road',
    lane2: 'Block B',
    city: 'New York',
    state: 'NY',
    zip: '10002'
  }
},
{
  _id: 'doc24',
  name: 'Dr. Michael Brown',
  specialty: 'Dermatologist',
  experience: 11,
  rating: 4.6,
  image: general,
  degree: 'MBBS, MD - Dermatology',
  about: 'Expert in skin treatments, acne therapy, and cosmetic dermatology with modern laser procedures.',
  fees: 2500,
  address: {
    lane1: '88 Skin Avenue',
    lane2: 'Suite 305',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90001'
  }
},
{
  _id: 'doc25',
  name: 'Dr. Sarah Wilson',
  specialty: 'Pediatrician',
  experience: 9,
  rating: 4.7,
  image: general,
  degree: 'MBBS, MD - Pediatrics',
  about: 'Provides compassionate care for infants and children with expertise in vaccinations and child development.',
  fees: 2000,
  address: {
    lane1: '12 Kids Health St',
    lane2: 'Floor 2',
    city: 'Chicago',
    state: 'IL',
    zip: '60007'
  }
},
{
  _id: 'doc26',
  name: 'Dr. James Anderson',
  specialty: 'Orthopedic',
  experience: 16,
  rating: 4.9,
  image: general,
  degree: 'MBBS, MS - Orthopedics',
  about: 'Specialist in joint replacement and sports injuries with extensive surgical experience.',
  fees: 4500,
  address: {
    lane1: '77 Bone Care Blvd',
    lane2: 'Wing A',
    city: 'Houston',
    state: 'TX',
    zip: '77001'
  }
},
{
  _id: 'doc27',
  name: 'Dr. Olivia Martinez',
  specialty: 'Gynecologist',
  experience: 13,
  rating: 4.8,
  image: general,
  degree: 'MBBS, MD - Gynecology',
  about: 'Experienced in women’s health, pregnancy care, and advanced laparoscopic procedures.',
  fees: 3000,
  address: {
    lane1: '33 Women Care Rd',
    lane2: 'Suite 101',
    city: 'Phoenix',
    state: 'AZ',
    zip: '85001'
  }
},
{
  _id: 'doc28',
  name: 'Dr. Daniel Lee',
  specialty: 'Neurologist',
  experience: 12,
  rating: 4.7,
  image: general,
  degree: 'MBBS, DM - Neurology',
  about: 'Treats neurological disorders including migraines, epilepsy, and stroke rehabilitation.',
  fees: 5000,
  address: {
    lane1: '90 Brain Health Ave',
    lane2: 'Block C',
    city: 'Boston',
    state: 'MA',
    zip: '02101'
  }
},
{
  _id: 'doc29',
  name: 'Dr. Sophia Johnson',
  specialty: 'Psychiatrist',
  experience: 10,
  rating: 4.6,
  image: general,
  degree: 'MBBS, MD - Psychiatry',
  about: 'Provides mental health counseling and treatment for anxiety, depression, and stress disorders.',
  fees: 2800,
  address: {
    lane1: '56 Mind Wellness St',
    lane2: 'Floor 4',
    city: 'Seattle',
    state: 'WA',
    zip: '98101'
  }
},
{
  _id: 'doc30',
  name: 'Dr. William Harris',
  specialty: 'General Physician',
  experience: 18,
  rating: 4.9,
  image: general,
  degree: 'MBBS, MD - General Medicine',
  about: 'Senior physician offering primary healthcare services and chronic disease management.',
  fees: 2200,
  address: {
    lane1: '10 Health Plaza',
    lane2: 'Suite 500',
    city: 'San Diego',
    state: 'CA',
    zip: '92101'
  }
},
{
  _id: 'doc31',
  name: 'Dr. Ava Thompson',
  specialty: 'Dentist',
  experience: 8,
  rating: 4.5,
  image: general,
  degree: 'BDS, MDS - Dental Surgery',
  about: 'Expert in cosmetic dentistry, root canal treatment, and smile design.',
  fees: 1500,
  address: {
    lane1: '19 Smile Street',
    lane2: 'Ground Floor',
    city: 'Miami',
    state: 'FL',
    zip: '33101'
  }
},
{
  _id: 'doc32',
  name: 'Dr. Ethan Clark',
  specialty: 'ENT Specialist',
  experience: 15,
  rating: 4.8,
  image: general,
  degree: 'MBBS, MS - ENT',
  about: 'Treats ear, nose, and throat disorders including sinus surgery and hearing problems.',
  fees: 3200,
  address: {
    lane1: '71 ENT Care Lane',
    lane2: 'Suite 210',
    city: 'Denver',
    state: 'CO',
    zip: '80014'
  }
}
]

   export const specialties = [
  {
    id: 1,
    name: "Physician",
    image: general,
    description: "Primary and general medical consultation",
  },
  {
    id: 2,
    name: "Cardiologist",
    image: cardio,
    description: "Heart and blood vessel related treatments",
  },
  {
    id: 3,
    name: "Dermatologist",
    image: dermato,
    description: "Skin, hair, and nail related treatments ",
  },
  {
    id: 4,
    name: "Pediatrician",
    image: pedriatic,
    description: "Medical care for infants and children",
  },
  {
    id: 5,
    name: "Orthopedic",
    image: ortho,
    description: "Bones, joints, and muscle treatments",
  },
  {
    id: 6,
    name: "Gynecologist",
    image: gyne,
    description: "Women’s health and pregnancy care",
  },
  {
    id: 7,
    name: "Neurologist",
    image: neuro,
    description: "Brain, spine, and nervous system care",
  },
  {
    id: 8,
    name: "Psychiatrist",
    image: psych,
    description: "Mental health and behavioral care and treatments",
  },
];

 