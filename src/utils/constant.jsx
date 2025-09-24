import { AccountBalance, Apartment, LocationCity, Password } from "@mui/icons-material";

export const HEADER_HEIGHT = "4rem"

export const columns = [
  {
    field: 'fullName',
    headerName: 'Full name',
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    flex: 1,
    valueGetter: (value, row) => `${row.firstname || ''} ${row.lastname || ''}`,
  }, 
  {
    field: 'office',
    headerName: 'Office',
    flex: 1,
    editable: false,
  },
  {
    field: 'purpose',
    headerName: 'Purpose',
    flex: 1,
    editable: false,
  },
  {
    field: 'starttime',
    headerName: 'Start Date & Time',
    flex: 1,
    editable: false,
  },
  {
    field: 'endtime',
    headerName: 'End Date & Time',
    flex: 1,
    editable: false,
  }, 
  {
    field: 'status',
    headerName: 'status',
    flex: .5,
    editable: false,
  }
];

export const papers = [
    { 
      id: 1, 
      icon: <AccountBalance sx={{fontSize: 50, color: '#347433'}}/>, 
      title: "Mega Capitol", 
      subTitle: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda numquam ratione accusantium molestiae.' 
    },
    { 
      id: 2, 
      icon: <Apartment sx={{fontSize: 50, color: '#347433'}}/>, 
      title: "Convention Center", 
      subTitle: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda numquam ratione accusantium molestiae.'
    },
    { 
      id: 3, 
      icon: <LocationCity sx={{fontSize: 50, color: '#347433'}}/>, 
      title: "New Governance Building", 
      subTitle: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda numquam ratione accusantium molestiae.'
    },
  ];


// SAMPLE DATA
export const users = [
    {
        id: 1,
        firstname: 'Yman', 
        lastname: 'Mangaring',
        email: 'ymanmangaring0@gmail.com', 
        username: 'admin',
        Password: 'admin123',
        role: 'admin'
    },
    {
        id: 2,
        firstname: 'Erica', 
        lastname: 'Trasforte',
        email: 'ericatrasforte0@gmail.com', 
        username: 'client',
        Password: 'client123',
        role: 'client'
    }
];


export const Appointments = [
    {
        id: 1, 
        firstname: 'Erica', 
        lastname: 'Trasforte', 
        email: 'ericatrasforte0@gmail.com',
        address: 'San Jose, San Pablo City', 
        status: 'pending',
        office: 'Office of the City Mayor',
        purpose: 'Erica purpose', 
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis laboriosam inventore, eos incidunt voluptatum obcaecati consectetur quaerat, vero mollitia hic, eum placeat? Natus adipisci voluptas eos labore laudantium excepturi voluptatem!', 
        starttime: '10/1/2025 11:00 AM', 
        endtime: '10/2/2025 8:23 AM', 
    },
    {
        id: 2, 
        firstname: 'Yman ', 
        lastname: 'Mangaring', 
        email: 'ymanmpurdy0@gmail.com', 
        address: 'San Jose, San Pablo City',
        status: 'active',
        office: 'Convention Center',
        purpose: 'Yman purpose', 
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis laboriosam inventore, eos incidunt voluptatum obcaecati consectetur quaerat, vero mollitia hic, eum placeat? Natus adipisci voluptas eos labore laudantium excepturi voluptatem!', 
        starttime: '09/24/2025 11:00 AM', 
        endtime: '09/29/2025 11:00 AM', 
    },
    {
        id: 3, 
        firstname: 'Lala ', 
        lastname: 'Mangaring', 
        email: 'lalamangaring0@gmail.com', 
        address: 'San Jose, San Pablo City',
        status: 'pending',
        office: 'Mega Capitol',
        purpose: 'Lala purpose', 
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis laboriosam inventore, eos incidunt voluptatum obcaecati consectetur quaerat, vero mollitia hic, eum placeat? Natus adipisci voluptas eos labore laudantium excepturi voluptatem!', 
        starttime: '10/10/2025 11:00 AM', 
        endtime: '10/12/2025 11:00 AM', 
    }
];

export const accordionData = [
  {
    title: 'CELEBRATION',
    Building: 'Convention Center',
    starttime: '10/1/2025 11:00 AM',
    endtime: '10/1/2025 11:00 AM',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Error, ex facere dolor aspernatur facilis deserunt hic atque quia pariatur assumenda beatae neque, quod debitis eos voluptate nobis nemo esse recusandae?'
  },
  {
    title: 'MEETING',
    Building: 'Mega Capitol',
    starttime: '10/1/2025 11:00 AM',
    endtime: '10/1/2025 11:00 AM',
    description: 'Team sync-up to review project milestones and next steps.'
  },
  {
    title: 'WORKSHOP',
    Building: '8 Storey Building',
    starttime: '10/1/2025 11:00 AM',
    endtime: '10/1/2025 11:00 AM',
    description: 'Hands-on technical workshop focusing on frontend development.'
  },
];
