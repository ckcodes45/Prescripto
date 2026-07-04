import appointment_img from './appointment_img.png'
import header_img from './header_img.png'
import group_profiles from './group_profiles.png'
import profile_pic from './profile_pic.png'
import contact_image from './contact_image.png'
import about_image from './about_image.png'
import logo from './logo.svg'
import dropdown_icon from './dropdown_icon.svg'
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.svg'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import doc1 from './doc1.png'
import doc2 from './doc2.png'
import doc3 from './doc3.png'
import doc4 from './doc4.png'
import doc5 from './doc5.png'
import doc6 from './doc6.png'
import doc7 from './doc7.png'
import doc8 from './doc8.png'
import doc9 from './doc9.png'
import doc10 from './doc10.png'
import doc11 from './doc11.png'
import doc12 from './doc12.png'
import doc13 from './doc13.png'
import doc14 from './doc14.png'
import doc15 from './doc15.png'
import Dermatologist from './Dermatologist.svg'
import Gastroenterologist from './Gastroenterologist.svg'
import General_physician from './General_physician.svg'
import Gynecologist from './Gynecologist.svg'
import Neurologist from './Neurologist.svg'
import Pediatricians from './Pediatricians.svg'

export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    doc1,
    doc2,
    doc3,
    doc4,
    doc5,
    doc6,
    doc7,
    doc8,
    doc9,
    doc10,
    doc11,
    doc12,
    doc13
}

export const specialityData = [
    {
        speciality: 'General Physician',
        image: General_physician
    },
    {
        speciality: 'Gynecologist',
        image: Gynecologist
    },
    {
        speciality: 'Dermatologist',
        image: Dermatologist
    },
    {
        speciality: 'Pediatrician',
        image: Pediatricians
    },
    {
        speciality: 'Neurologist',
        image: Neurologist
    },
    {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist
    },
]

export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Arjun Sharma',
        image: doc1,
        speciality: 'General Physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Arjun Sharma has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 500,
        address: 'Sector 14, Gurgaon, Haryana'
    },
    {
        _id: 'doc2',
        name: 'Dr. Priya Nair',
        image: doc2,
        speciality: 'Gynecologist',
        degree: 'MBBS, MD',
        experience: '3 Years',
        about: 'Dr. Priya Nair is dedicated to women\'s health, offering compassionate and expert gynecological care with a patient-first approach.',
        fees: 600,
        address: 'Koramangala, Bengaluru, Karnataka'
    },
    {
        _id: 'doc3',
        name: 'Dr. Rahul Verma',
        image: doc3,
        speciality: 'Dermatologist',
        degree: 'MBBS, DVD',
        experience: '5 Years',
        about: 'Dr. Rahul Verma specialises in skin, hair, and nail disorders, with expertise in both medical and cosmetic dermatology.',
        fees: 400,
        address: 'Andheri West, Mumbai, Maharashtra'
    },
    {
        _id: 'doc4',
        name: 'Dr. Sneha Reddy',
        image: doc4,
        speciality: 'Pediatrician',
        degree: 'MBBS, DCH',
        experience: '2 Years',
        about: 'Dr. Sneha Reddy is passionate about child health, providing gentle and thorough care to infants, children, and adolescents.',
        fees: 450,
        address: 'Banjara Hills, Hyderabad, Telangana'
    },
    {
        _id: 'doc5',
        name: 'Dr. Vikram Singh',
        image: doc5,
        speciality: 'Neurologist',
        degree: 'MBBS, DM',
        experience: '6 Years',
        about: 'Dr. Vikram Singh is an expert neurologist with extensive experience in diagnosing and treating disorders of the brain, spinal cord, and nervous system.',
        fees: 700,
        address: 'Defence Colony, New Delhi'
    },
    {
        _id: 'doc6',
        name: 'Dr. Kavitha Menon',
        image: doc6,
        speciality: 'Neurologist',
        degree: 'MBBS, DM',
        experience: '8 Years',
        about: 'Dr. Kavitha Menon brings decades of expertise in neurology, helping patients manage complex neurological conditions with evidence-based treatment.',
        fees: 750,
        address: 'T. Nagar, Chennai, Tamil Nadu'
    },
    {
        _id: 'doc7',
        name: 'Dr. Amit Joshi',
        image: doc7,
        speciality: 'General Physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Amit Joshi provides holistic primary care services and is known for his thorough diagnostic approach and patient-friendly demeanour.',
        fees: 500,
        address: 'Aundh, Pune, Maharashtra'
    },
    {
        _id: 'doc8',
        name: 'Dr. Ananya Iyer',
        image: doc8,
        speciality: 'Gynecologist',
        degree: 'MBBS, MS',
        experience: '5 Years',
        about: 'Dr. Ananya Iyer specialises in obstetrics and gynaecology, guiding women through every stage of reproductive health with empathy and expertise.',
        fees: 650,
        address: 'Jayanagar, Bengaluru, Karnataka'
    },
    {
        _id: 'doc9',
        name: 'Dr. Suresh Patel',
        image: doc9,
        speciality: 'Dermatologist',
        degree: 'MBBS, MD',
        experience: '7 Years',
        about: 'Dr. Suresh Patel is a highly experienced dermatologist committed to treating a wide range of skin conditions with modern and proven techniques.',
        fees: 550,
        address: 'Navrangpura, Ahmedabad, Gujarat'
    },
    {
        _id: 'doc10',
        name: 'Dr. Deepa Krishnan',
        image: doc10,
        speciality: 'Pediatrician',
        degree: 'MBBS, MD',
        experience: '4 Years',
        about: 'Dr. Deepa Krishnan is known for her warm approach to paediatric care, ensuring children receive the best treatment in a comfortable environment.',
        fees: 480,
        address: 'Adyar, Chennai, Tamil Nadu'
    },
    {
        _id: 'doc11',
        name: 'Dr. Rohan Mehta',
        image: doc11,
        speciality: 'Neurologist',
        degree: 'MBBS, DM',
        experience: '5 Years',
        about: 'Dr. Rohan Mehta is a neurologist with a focus on headache disorders, epilepsy management, and stroke rehabilitation.',
        fees: 680,
        address: 'Borivali East, Mumbai, Maharashtra'
    },
    {
        _id: 'doc12',
        name: 'Dr. Meera Agarwal',
        image: doc12,
        speciality: 'Neurologist',
        degree: 'MBBS, DM',
        experience: '6 Years',
        about: 'Dr. Meera Agarwal is a distinguished neurologist who combines cutting-edge research with compassionate clinical care.',
        fees: 700,
        address: 'Hazratganj, Lucknow, Uttar Pradesh'
    },
    {
        _id: 'doc13',
        name: 'Dr. Karthik Rajan',
        image: doc13,
        speciality: 'General Physician',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Karthik Rajan is a dedicated general physician offering comprehensive outpatient care for a wide spectrum of common and chronic conditions.',
        fees: 500,
        address: 'Velachery, Chennai, Tamil Nadu'
    },
    {
        _id: 'doc14',
        name: 'Dr. Pooja Desai',
        image: doc14,
        speciality: 'Gynecologist',
        degree: 'MBBS, DGO',
        experience: '4 Years',
        about: 'Dr. Pooja Desai is committed to providing high-quality, personalised gynaecological and obstetric care for women at every stage of life.',
        fees: 600,
        address: 'Satellite, Ahmedabad, Gujarat'
    },
    {
        _id: 'doc15',
        name: 'Dr. Nikhil Bose',
        image: doc15,
        speciality: 'Dermatologist',
        degree: 'MBBS, MD',
        experience: '2 Years',
        about: 'Dr. Nikhil Bose is a young and dynamic dermatologist passionate about skin care, offering modern treatments for both medical and aesthetic skin concerns.',
        fees: 420,
        address: 'Salt Lake, Kolkata, West Bengal'
    },
]