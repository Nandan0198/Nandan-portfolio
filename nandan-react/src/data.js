export const email = 'nandansept21@gmail.com'
export const profiles = {
  GitHub: 'https://github.com/Nandan0198',
  LinkedIn: 'https://linkedin.com/in/nandan-kumar-37853b30a',
  Codolio: 'https://codolio.com/profile/Nandan0198',
}
export const resume = '/Nandan-Kumar-Resume.pdf'

export const projects = [
  {
    title: 'Order Processing System', repo: 'Order-Processing-System',
    dates: 'Feb – Mar 2026', tools: ['Java 17', 'Spring Boot', 'Apache Kafka', 'Docker'],
    summary: 'A REST API that hands orders off to Kafka so the client can keep going while a consumer processes each order.',
    details: [
      ['The request', 'The client posts an order ID, a product and a quantity to /orders. A Spring Boot controller passes the data to a Kafka producer.'],
      ['The handoff', 'The producer publishes an order event to a Kafka topic. A separate consumer listens for new events and processes them asynchronously. The API response confirms the handoff, not order completion.'],
      ['Local testing', 'I used Docker Compose to run Kafka and ZooKeeper locally, then sent test orders with Postman and checked the consumer logs.'],
    ],
  },
  {
    title: 'Journal App', repo: 'journalApp',
    dates: 'Nov – Dec 2025', tools: ['Java', 'Spring Boot', 'Spring Security', 'MySQL'],
    summary: 'A private journal API where people can write, edit and delete entries, with access scoped to the signed-in user.',
    details: [
      ['Access control', 'Spring Security checks the user’s identity and permissions. Each person can read and modify only their own journal entries.'],
      ['API design', 'I separated request handling, business logic and MySQL queries across controller, service and repository layers. I built more than ten endpoints with validation and error handling.'],
      ['Performance', 'I tested the API with more than 500 simulated requests in Postman. Optimizing the SQL queries reduced response time by about 25% in my tests.'],
    ],
  },
]

export const background = {
  Skills: [
    ['Languages', 'Java, Python, JavaScript, C++, SQL, HTML & CSS'],
    ['Backend', 'Spring Boot, Hibernate, JPA, REST APIs, Kafka, OOP'],
    ['Databases', 'MySQL, PostgreSQL, MongoDB'],
    ['Tools', 'Git, Docker, Kubernetes, Maven, Linux, CI/CD'],
  ],
  Education: [
    ['2023 – 2027', 'B.Tech in Information Technology, Chandigarh University, Mohali · 7.62/10 CGPA'],
    ['2022 – 2023', 'Class XII, Sucheta Memorial School, Gurugram · CBSE'],
    ['2020 – 2021', 'Class X, Mata Kasturi Devi Public School, New Delhi · CBSE'],
  ],
  Certificates: [
    ['IIT Roorkee', 'Web and Mobile App Development, iHUB DivyaSampark'],
    ['DeepLearning.AI', 'Neural Networks and Deep Learning'],
    ['IBM', 'Databases and SQL for Data Science with Python'],
  ],
}

export const roles = [
  ['Nov 2026 – Present', 'Axlero Solutions', 'Java Developer Intern', 'I build REST services in Java 17 and Spring Boot 3, map data to PostgreSQL with JPA, and implement JWT authentication. I also document endpoints with OpenAPI.'],
  ['Jun – Jul 2025', 'Deloitte Australia', 'Technology Job Simulation', 'In this virtual program, I analyzed client requirements and proposed technical solutions as part of a simulated Agile team.'],
]
