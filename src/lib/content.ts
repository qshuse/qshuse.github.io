export const locales = ["en", "vi"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export const profile = {
  name: "Trần Thái Quốc",
  email: "thaiquocse@gmail.com",
  github: "https://github.com/qshuse",
  linkedin: "",
  cv: "/Tran_Thai_Quoc_Backend_Developer_CV.pdf",
};

export type Skill = {
  id: "architecture" | "access" | "workflow" | "stream" | "hosting" | "data";
  title: string;
  topic: string;
  heading: string;
  purpose: string;
  application: string;
  diagram: readonly string[];
  tools: readonly string[];
};

type Project = {
  id: string;
  name: string;
  date: string;
  role: string;
  context: string;
  outcome: string;
  approach: string;
  implementation: string;
  deployment?: string;
  tools: readonly string[];
};

type Copy = {
  meta: string;
  skip: string;
  nav: { home: string; experience: string; skills: string; stack: string; projects: string; research: string; contact: string; language: string; label: string; menu: string };
  hero: { city: string; role: string; summary: string; projects: string; systems: string };
  experience: { title: string; role: string; affiliation: string; present: string; roleLabel: string; collaboration: string; summary: string };
  skills: { title: string; cards: Skill[] };
  stack: string;
  projects: { title: string; items: Project[] };
  research: {
    title: string;
    subtitle: string;
    overview: string;
    question: string;
    finding: string;
    components: Record<(typeof nimbusComponents)[number]["repo"], string>;
    stackTitle: string;
  };
  education: { school: string; major: string };
  contact: { title: string; download: string; email: string; copy: string; copied: string; copyError: string; top: string };
};

const architecture = {
  id: "architecture",
  diagram: ["API", "Domain", "Service", "Repository"],
  tools: ["C#", "ASP.NET Core", "Python", "FastAPI"],
} as const;
const access = { id: "access", tools: ["RBAC", "JWT", "Redis"] } as const;
const workflow = { id: "workflow", tools: ["C#", "ASP.NET Core", "SQL Server"] } as const;
const stream = { id: "stream", tools: ["WebSocket", "SSE", "RabbitMQ", "FastAPI"] } as const;

const hosting = { id: "hosting", tools: ["Docker", "Docker Compose", "Jenkins"] } as const;
const data = { id: "data", tools: ["MongoDB", "SQL Server", "PostgreSQL", "Dapper", "EF Core"] } as const;

const mes = { id: "mes", date: "07/2026", tools: ["ASP.NET Core", "EF Core", "PostgreSQL", "RBAC", "JWT", "Redis", "MinIO", "Docker", "Docker Compose", "Jenkins"] } as const;
const fsm = { id: "fsm", date: "01/2025", tools: ["ASP.NET Core", "SQL Server", "Dapper", "RDLC"] } as const;
const robot = { id: "robot", date: "01/2026", tools: ["Python", "FastAPI", "ROS 2", "Open-RMF", "PostgreSQL", "RabbitMQ", "WebSocket", "SSE", "Docker", "Docker Compose"] } as const;

export const nimbusComponents = [
  { repo: "NimbusClient", name: "Nimbus Client" },
  { repo: "Nimbus", name: "Nimbus API" },
  { repo: "NimbusWorker", name: "Nimbus Worker" },
] as const;

export const nimbusStack = [
  { id: "frontend", en: "Frontend", vi: "Frontend", tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { id: "backend", en: "Backend", vi: "Backend", tools: ["ASP.NET Core", "EF Core", "Python", "JWT", "RBAC", "Redis"] },
  { id: "ai", en: "AI & RAG", vi: "AI và RAG", tools: ["Ollama", "Qwen", "bge-m3", "LightRAG", "MarkItDown"] },
  { id: "data", en: "Data & messaging", vi: "Dữ liệu và hàng đợi", tools: ["PostgreSQL", "pgvector", "MinIO", "RabbitMQ"] },
  { id: "deployment", en: "Deployment", vi: "Triển khai", tools: ["Docker", "Docker Compose", "Nginx", "Jenkins"] },
] as const;

// Shared technology names, with localized group headings.
export const techStack = [
  {
    id: "languages", en: "Programming languages", vi: "Ngôn ngữ lập trình",
    tools: ["C#", "Python", "SQL", "T-SQL", "TypeScript"],
  },
  {
    id: "retrieval", en: "AI & document search", vi: "AI và tìm kiếm tài liệu",
    tools: ["LightRAG", "Ollama", "Qwen", "pgvector", "MarkItDown"],
  },
  {
    id: "backend", en: "Backend & APIs", vi: "Backend và API",
    tools: [".NET", "ASP.NET Core Web API", "FastAPI", "REST APIs"],
  },
  {
    id: "design", en: "Software design", vi: "Thiết kế phần mềm",
    tools: ["OOP", "SOLID", "Clean Code", "Design Patterns", "Layered Architecture"],
  },
  {
    id: "frontend", en: "Frontend", vi: "Frontend",
    tools: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "storage", en: "Databases & storage", vi: "Cơ sở dữ liệu và lưu trữ",
    tools: ["SQL Server", "PostgreSQL", "MongoDB", "Redis", "MinIO"],
  },
  {
    id: "access", en: "Data access & reporting", vi: "Truy cập dữ liệu và báo cáo",
    tools: ["Entity Framework Core", "Dapper", "Stored Procedures", "RDLC"],
  },
  {
    id: "auth", en: "Authentication & authorization", vi: "Xác thực và phân quyền",
    tools: ["JWT", "RBAC"],
  },
  {
    id: "messaging", en: "Messaging & real-time communication", vi: "Hàng đợi và giao tiếp thời gian thực",
    tools: ["RabbitMQ", "WebSocket", "Server-Sent Events (SSE)"],
  },
  {
    id: "robotics", en: "Robotics", vi: "Công nghệ robot",
    tools: ["ROS 2", "Open-RMF"],
  },
  {
    id: "deployment", en: "Version control & deployment", vi: "Quản lý phiên bản và triển khai",
    tools: ["Git", "Docker", "Docker Compose", "Nginx", "Jenkins"],
  },
] as const;

export const dictionaries: Record<Locale, Copy> = {
  en: {
    meta: "Trần Thái Quốc, Backend Developer at VNTT. Backend architecture, role-based access, field approvals and real-time robot monitoring in C# and Python.",
    skip: "Skip to content",
    nav: {
      home: "Overview", experience: "Experience", skills: "Expertise", stack: "Tech stack", projects: "Projects", research: "Research",
      contact: "Get in touch", language: "Language", label: "Main navigation", menu: "Menu",
    },
    hero: {
      city: "Ho Chi Minh City, Vietnam",
      role: "Backend Developer",
      summary: "At VNTT, I proposed the backend architecture and designed role-based access for a manufacturing system. My work also covers field report approvals and real-time robot fleet monitoring. I work with business analysts and fellow developers to refine feature requirements, then with the QC team to verify expected behavior in everyday scenarios and edge cases.",
      projects: "View projects", systems: "Selected projects",
    },
    stack: "Tech stack",
    skills: {
      title: "Technical expertise",
      cards: [
        {
          ...architecture, title: "Backend architecture", topic: "API · Domain · Service · Repository",
          heading: "Separating business rules from data access",
          purpose: "A layered backend gives each business rule a single place to live. Web and mobile clients can follow the same rules even when they send different requests or display the results differently.",
          application: "The API defines request and response formats. The Domain layer describes business entities, the Service layer applies the rules, and repositories handle database operations. This separation lets me change a query without rewriting the workflow or breaking the client contract.",
        },
        {
          ...access, title: "Access control", topic: "RBAC · JWT · Redis",
          diagram: ["User", "Role", "Function", "Action"],
          heading: "Controlling access to individual actions",
          purpose: "Authentication establishes who is making a request. Role-based access control (RBAC) determines what that person can do. Separating the two lets administrators change a team’s permissions without changing how its members sign in.",
          application: "The API validates the JWT and checks the requested action against the user’s roles. Redis caches permissions to reduce database lookups and holds a separate blocklist so the API can reject revoked tokens before they expire.",
        },
        {
          ...workflow, title: "Approval workflows", topic: "State transitions and history",
          diagram: ["Submission", "Review", "Decision", "History"],
          heading: "Making each approval decision traceable",
          purpose: "An approval workflow should make it easy to see where a request stands, who can act next and what needs to change if it comes back for revision.",
          application: "For each stage, I define who can approve, reject or return a request and which state follows each decision. Each review round retains the reviewer, timestamp and reason for rejection, so a resubmission preserves the context of earlier decisions.",
        },
        {
          ...stream, title: "Real-time systems", topic: "WebSocket · SSE · RabbitMQ",
          diagram: ["WebSocket", "State", "SSE", "Browser"],
          heading: "Delivering updates as they happen",
          purpose: "Live applications need an accurate starting point as well as ongoing updates. A new connection receives the current state immediately, then the backend pushes fresh data when the state changes.",
          application: "WebSocket carries incoming events, and Server-Sent Events (SSE) deliver one-way updates to browsers. For work that can finish later, RabbitMQ queues messages so the sending service can continue without waiting for the receiving service to finish.",
        },
        {
          ...hosting, title: "Deployment & hosting", topic: "Docker · Jenkins",
          diagram: ["Jenkins", "Image", "Compose", "Server"],
          heading: "Hosting one application across 3 environments",
          purpose: "My deployment work covers server setup, application hosting and releases across 3 environments. Docker packages each service with its dependencies, while Docker Compose keeps environment-specific settings separate from the image.",
          application: "A Jenkins pipeline builds the Docker image, publishes it to a registry and checks the Compose configuration before deployment. The same image can then run on each server with its own configuration, keeping application changes separate from environment changes.",
        },
        {
          ...data, title: "Databases", topic: "MongoDB · SQL Server · PostgreSQL",
          diagram: ["Collection", "Document", "Field", "Value"],
          heading: "Designing for how data is read and updated",
          purpose: "Data modeling starts with the records an application reads together and the changes it needs to make in a single operation. SQL Server and PostgreSQL suit related records across tables. MongoDB lets me group closely related fields in a single document.",
          application: "In .NET services, EF Core handles entity relationships and schema migrations. Dapper gives me direct control over parameterized SQL queries and stored procedure calls, including how the results map to application models.",
        },
      ],
    },
    experience: {
      title: "Work experience", role: "Backend Software Developer", affiliation: "A member of Becamex IDC",
      present: "Present", roleLabel: "Role",
      collaboration: "I work with business analysts and developers to turn feature ideas into business rules. We agree on who can perform each action, what data is required and how the system should handle exceptions.",
      summary: "I build shared backend services in C# and Python so web and mobile apps apply the same validation and access checks. Before each release, I work with QC to catch regressions in existing workflows.",
    },
    projects: {
      title: "Projects at VNTT",
      items: [
        {
          ...mes, name: "Manufacturing Execution System (MES)", role: "Backend developer",
          context: "A system for managing factories, production lines, stations and equipment, used by plant administrators and production teams.",
          outcome: "Proposed a layered backend architecture and designed its role-based access model. Factory administrators can give one team read-only access to production lines and let another edit them, all without a software release.",
          approach: "Permission checks and business rules serve different purposes. A user may have permission to edit a station, for example, but the service still blocks a transfer to another factory while machines at the original site remain linked to that station.",
          implementation: "When an administrator changes a role, the new permissions apply right away, and a logged-out session is shut off at once so it cannot be reused. Equipment attachments are stored in one place and linked to each equipment record, so production teams find them quickly instead of searching through folders or paper files.",
          deployment: "I set up servers for three MES environments and configured Jenkins to build and publish Docker images. The pipeline validates the Docker Compose settings before each deployment.",
        },
        {
          ...robot, name: "Robot Fleet Management (Open-RMF)", role: "Backend developer",
          context: "A platform that runs robots from different manufacturers in one place. It receives transport requests, assigns each one to a suitable robot, keeps the robots from blocking one another and lets operators follow every fleet in real time.",
          outcome: "I built the system from its first version and delivered most of its backend features, from the orchestration platform to the integration with real robots, so moving goods in the warehouse no longer depends on people driving or watching each robot.",
          approach: "My work includes the initial orchestration platform; dynamic configuration that lets operators add fleets and robots and adjust their settings from the web interface without a restart; the integration of AutoXing’s L600 mobile robot and FK-01 forklift for driving, lifting and lowering pallets and charging; receiving requests from the warehouse’s orchestration software and reporting progress at every step; streaming the position and status of every robot to the interface in real time; and a simulated fleet for testing.",
          implementation: "I also handled what happens on a real floor: detecting a disconnected robot within seconds, freeing a stuck robot, cancelling a running task, reporting at once when no robot accepts a task, and holding a robot until a handoff signal arrives before it moves on. As a result, AutoXing robots complete a whole delivery on their own: driving to the pickup, lifting the pallet, carrying it to the drop-off, setting it down and returning to the charger. Operators no longer assign tasks, move pallets or send robots to charge by hand, and only step in when the system raises an issue.",
          deployment: "I used Docker Compose to deploy the Open-RMF backend across three environments. Keeping server settings separate let me use the same Docker image in all three.",
        },
        {
          ...fsm, name: "Field Service Management (FSM)", role: "Backend developer",
          context: "A web and mobile app where field technicians file acceptance reports for completed work and send them through approval.",
          outcome: "Digitized the acceptance reporting process and built a multi-level approval workflow, so each approval level can review and approve reports directly in the system. Technicians and supervisors can see who needs to act next, why a report was returned and whether a revised submission is still awaiting review.",
          approach: "Each submission captures the workflow version, approval stages and eligible reviewers. Supervisors can still see which rules applied to a decision even after the approval process changes.",
          implementation: "Reports are routed to the right reviewers and acceptance documents are generated automatically, which cuts out manual paperwork and follow-up. Every submission, approval and return is recorded with who acted and when, so the progress of each report stays transparent and easy to trace.",
        },
      ],
    },
    research: {
      title: "Personal research project",
      stackTitle: "Technologies used",
      subtitle: "A private AI assistant for internal documents",
      overview: "I built Nimbus to explore how employees could ask questions about internal documents without copying sensitive information into public chatbots. Cloud AI services charge per token, so sending long files or many documents with every question quickly drives up the bill. Nimbus passes the model only a few of the most relevant passages, and every model, from chat and embeddings to entity extraction, runs on the company’s own servers through Ollama. Documents never leave the company’s infrastructure, and costs do not grow with document length or the number of questions.",
      question: "What can the assistant do on a user’s behalf?",
      finding: "Each tool the assistant can call maps to a function and action in the same RBAC model that protects the REST API. Nimbus only offers the model tools the user’s roles allow, rejects calls to anything else and checks the permission again just before a tool runs. Listing user accounts, for example, requires the user-management permission. Document search uses retrieval-augmented generation (RAG) and returns source references so the user can verify each answer. Search currently covers every indexed file; per-document access is the next step.",
      components: {
        NimbusClient: "The Next.js interface supports multipart uploads and shows indexing progress. It streams answers over SSE and displays the sources so readers can verify them.",
        Nimbus: "The ASP.NET Core API runs Qwen through Ollama and stores files in MinIO. It writes file metadata and indexing events in the same PostgreSQL transaction (transactional outbox), so the system can retry delivery if RabbitMQ is unavailable.",
        NimbusWorker: "A Python worker consumes RabbitMQ events, converts files to Markdown with MarkItDown and sends them to LightRAG for indexing. LightRAG stores the knowledge graph, chunks and bge-m3 vectors in PostgreSQL with pgvector. The worker also removes deleted documents and handles duplicate deliveries.",
      },
    },
    education: { school: "FPT University", major: "Software Engineering" },
    contact: {
      title: "Get in touch", download: "Download CV (PDF)", email: "Send email", copy: "Copy address", copied: "Copied",
      copyError: "Could not copy the address. Select the email address to copy it.", top: "Back to top",
    },
  },
  vi: {
    meta: "Trần Thái Quốc, lập trình viên backend tại VNTT. Thiết kế kiến trúc, phân quyền, phê duyệt hồ sơ hiện trường và giám sát đội robot bằng C# và Python.",
    skip: "Đến nội dung chính",
    nav: {
      home: "Tổng quan", experience: "Kinh nghiệm", skills: "Chuyên môn", stack: "Công nghệ", projects: "Dự án", research: "Nghiên cứu",
      contact: "Liên hệ", language: "Ngôn ngữ", label: "Điều hướng chính", menu: "Trình đơn",
    },
    hero: {
      city: "TP. Hồ Chí Minh, Việt Nam",
      role: "Lập trình viên Backend",
      summary: "Tại VNTT, tôi đề xuất kiến trúc backend và thiết kế phân quyền cho hệ thống điều hành sản xuất, đồng thời phát triển quy trình duyệt hồ sơ hiện trường và hệ thống giám sát robot theo thời gian thực. Với mỗi tính năng, tôi phối hợp với BA và nhóm phát triển để làm rõ yêu cầu, sau đó cùng QC kiểm tra các tình huống thực tế và trường hợp ngoại lệ.",
      projects: "Xem dự án", systems: "Dự án tiêu biểu",
    },
    stack: "Công nghệ sử dụng",
    skills: {
      title: "Chuyên môn kỹ thuật",
      cards: [
        {
          ...architecture, title: "Kiến trúc backend", topic: "API · Domain · Service · Repository",
          heading: "Tách xử lý nghiệp vụ khỏi truy cập dữ liệu",
          purpose: "Kiến trúc phân lớp giúp ứng dụng web và di động dùng chung quy tắc nghiệp vụ. Khi cần tối ưu một truy vấn, nhóm phát triển có thể sửa ở tầng Repository mà vẫn giữ nguyên cách ứng dụng gọi API.",
          application: "Tầng API quy định dữ liệu đầu vào và đầu ra. Domain mô tả các thực thể nghiệp vụ, Service điều phối xử lý và Repository đảm nhiệm việc đọc, ghi dữ liệu.",
        },
        {
          ...access, title: "Phân quyền truy cập", topic: "RBAC · JWT · Redis",
          diagram: ["Người dùng", "Vai trò", "Chức năng", "Thao tác"],
          heading: "Kiểm soát quyền theo từng thao tác",
          purpose: "Backend xác thực người dùng bằng JWT rồi kiểm tra quyền theo vai trò (RBAC). Nhờ đó, quản trị viên có thể cấp quyền xem và quyền chỉnh sửa riêng cho từng nhóm người dùng.",
          application: "Redis lưu tạm quyền để giảm số lần truy vấn cơ sở dữ liệu. Khi xác thực, API cũng kiểm tra danh sách chặn trong Redis để từ chối các token đã thu hồi.",
        },
        {
          ...workflow, title: "Quy trình phê duyệt", topic: "Trạng thái và lịch sử xử lý",
          diagram: ["Gửi hồ sơ", "Xem xét", "Quyết định", "Lịch sử"],
          heading: "Theo dõi từng bước phê duyệt",
          purpose: "Quy trình nhiều cấp giúp người gửi biết yêu cầu đang chờ ở bước nào và ai có thể xử lý tiếp. Ở mỗi bước, hệ thống kiểm tra quyền của người duyệt và trạng thái hiện tại trước khi cho phép chuyển sang bước tiếp theo.",
          application: "Lịch sử từng lần gửi ghi rõ người xử lý, thời điểm và quyết định. Nếu yêu cầu bị trả lại, người gửi có thể xem lý do để chỉnh sửa trước khi gửi lại.",
        },
        {
          ...stream, title: "Hệ thống thời gian thực", topic: "WebSocket · SSE · RabbitMQ",
          diagram: ["WebSocket", "Trạng thái", "SSE", "Trình duyệt"],
          heading: "Cập nhật dữ liệu mà không cần tải lại trang",
          purpose: "Backend nhận sự kiện qua WebSocket và gửi cập nhật một chiều đến trình duyệt qua SSE. Khi kết nối, người dùng thấy ngay trạng thái hiện tại và nhận bản cập nhật mỗi khi dữ liệu thay đổi.",
          application: "Với các tác vụ có thể xử lý sau, RabbitMQ đưa thông điệp vào hàng đợi để dịch vụ gửi tiếp tục công việc mà không phải chờ bên nhận xử lý xong.",
        },
        {
          ...hosting, title: "Triển khai và vận hành", topic: "Docker · Jenkins",
          diagram: ["Jenkins", "Image", "Compose", "Máy chủ"],
          heading: "Vận hành cùng một ứng dụng trên 3 môi trường",
          purpose: "Tự thiết lập máy chủ và vận hành backend trên 3 môi trường. Docker đóng gói dịch vụ cùng các thư viện cần thiết. Docker Compose quản lý cấu hình riêng để mỗi môi trường có thể dùng chung một bản dựng.",
          application: "Jenkins tự động tạo Docker image, đẩy lên kho lưu trữ và kiểm tra cấu hình Compose trước khi triển khai dịch vụ lên máy chủ đích.",
        },
        {
          ...data, title: "Cơ sở dữ liệu", topic: "MongoDB · SQL Server · PostgreSQL",
          diagram: ["Tập hợp", "Tài liệu", "Trường", "Giá trị"],
          heading: "Thiết kế dữ liệu theo nhu cầu truy vấn",
          purpose: "Cách tổ chức dữ liệu phụ thuộc vào những thông tin ứng dụng thường đọc hoặc cập nhật cùng nhau. SQL Server và PostgreSQL phù hợp với dữ liệu có quan hệ giữa nhiều bảng. Với MongoDB, các trường thường được đọc cùng nhau có thể nằm trong một tài liệu.",
          application: "Trong ứng dụng .NET, EF Core quản lý quan hệ giữa các thực thể và các thay đổi cấu trúc cơ sở dữ liệu. Dapper cho phép chạy truy vấn SQL có tham số, gọi stored procedure và ánh xạ kết quả sang đối tượng C#.",
        },
      ],
    },
    experience: {
      title: "Kinh nghiệm làm việc", role: "Lập trình viên Backend", affiliation: "Thành viên Becamex IDC",
      present: "Hiện tại", roleLabel: "Vai trò",
      collaboration: "Tôi cùng BA và nhóm phát triển phân tích ý tưởng cho từng tính năng, xác định ai được thực hiện từng thao tác, dữ liệu nào là bắt buộc và hệ thống cần xử lý ngoại lệ ra sao.",
      summary: "Các dịch vụ backend tôi xây dựng bằng C# và Python giúp ứng dụng web và di động dùng chung quy tắc kiểm tra dữ liệu và phân quyền. Trước mỗi lần phát hành, tôi phối hợp với QC để phát hiện những thay đổi có thể gây lỗi cho các quy trình đang hoạt động.",
    },
    projects: {
      title: "Dự án tại VNTT",
      items: [
        {
          ...mes, name: "Điều hành sản xuất (MES)", role: "Lập trình viên backend",
          context: "Hệ thống quản lý nhà máy, dây chuyền, trạm và thiết bị, dùng cho quản trị viên và tổ sản xuất tại các nhà máy.",
          outcome: "Tôi đề xuất kiến trúc phân lớp và thiết kế mô hình phân quyền cho hệ thống. Quản trị viên có thể cấp quyền xem dây chuyền cho một nhóm và dành quyền chỉnh sửa cho nhóm khác mà không cần triển khai lại ứng dụng.",
          approach: "Tầng Service kiểm tra thêm các ràng buộc nghiệp vụ. Chẳng hạn, người có quyền sửa trạm vẫn không thể chuyển trạm sang nhà máy khác khi trạm còn gắn với máy ở nhà máy cũ.",
          implementation: "Khi quản trị viên đổi vai trò, quyền mới được áp dụng ngay; khi người dùng đăng xuất, phiên đăng nhập cũ bị vô hiệu hóa lập tức để không thể dùng lại. Tệp đính kèm của thiết bị được lưu tập trung và gắn với hồ sơ từng thiết bị, giúp tổ sản xuất tra cứu nhanh thay vì tìm trong thư mục hay giấy tờ rời.",
          deployment: "Tôi thiết lập máy chủ cho ba môi trường của MES và cấu hình Jenkins để dựng và đẩy Docker image lên registry. Trước mỗi lần triển khai, Jenkins kiểm tra cấu hình Docker Compose của môi trường đích.",
        },
        {
          ...robot, name: "Điều phối đội robot (Open-RMF)", role: "Lập trình viên backend",
          context: "Nền tảng vận hành robot của nhiều hãng khác nhau trên cùng một hệ thống: nhận yêu cầu vận chuyển hàng, giao việc cho robot phù hợp, điều phối để các robot không chặn đường nhau và cho người vận hành theo dõi mọi đội robot theo thời gian thực.",
          outcome: "Tôi dựng hệ thống từ phiên bản đầu tiên và đảm nhận phần lớn tính năng backend, từ nền tảng điều phối đến việc kết nối robot thật, giúp việc vận chuyển hàng trong kho không còn phụ thuộc vào người điều khiển hay theo dõi từng robot.",
          approach: "Phần tôi trực tiếp làm gồm: dựng nền tảng điều phối ban đầu; cơ chế cấu hình động để người vận hành thêm đội robot, thêm robot và chỉnh thông số ngay trên giao diện web mà không phải khởi động lại; kết nối robot tự hành L600 và xe nâng FK-01 của AutoXing để di chuyển, nâng hạ pallet và về sạc; nhận yêu cầu từ phần mềm điều phối kho và báo lại tiến độ từng bước; truyền vị trí, trạng thái của mọi robot lên giao diện theo thời gian thực; dựng đội robot mô phỏng để kiểm thử.",
          implementation: "Tôi cũng xử lý các tình huống thường gặp khi chạy thật: phát hiện robot mất kết nối trong vài giây, gỡ robot bị kẹt, hủy tác vụ đang chạy, báo ngay khi không robot nào nhận việc và giữ robot chờ tín hiệu bàn giao hàng trước khi đi tiếp. Nhờ đó, robot AutoXing tự hoàn thành trọn chuyến vận chuyển: đến điểm lấy hàng, nâng pallet, chở đến điểm trả, hạ hàng rồi về trạm sạc. Người vận hành giảm thiểu thao tác thủ công như giao việc, chuyển pallet hay đưa robot đi sạc, và chỉ can thiệp khi hệ thống báo sự cố.",
          deployment: "Tôi dùng Docker Compose để triển khai backend Open-RMF trên ba môi trường. Nhờ tách riêng cấu hình của từng máy chủ, cả ba môi trường đều dùng chung một Docker image.",
        },
        {
          ...fsm, name: "Quản lý hiện trường (FSM)", role: "Lập trình viên backend",
          context: "Ứng dụng web và di động để kỹ thuật viên lập biên bản nghiệm thu công việc tại hiện trường và gửi cho các cấp duyệt.",
          outcome: "Tôi số hóa quy trình báo cáo nghiệm thu và xây dựng luồng phê duyệt nhiều cấp, giúp các cấp phê duyệt xem và duyệt biên bản trực tiếp trên hệ thống. Kỹ thuật viên có thể xem hồ sơ đang chờ ai duyệt và đối chiếu lần gửi mới với lý do bị trả lại trước đó.",
          approach: "Mỗi lần trình đều lưu lại phiên bản quy trình, các cấp duyệt và danh sách người có thẩm quyền. Nhờ đó, lịch sử xử lý vẫn được giữ nguyên khi quy trình thay đổi.",
          implementation: "Hệ thống tự chuyển biên bản đến đúng người duyệt và tự xuất biên bản nghiệm thu, giảm thiểu thao tác thủ công như in ấn, chuyển giấy tờ hay nhắc duyệt. Mỗi lần trình, duyệt hoặc trả lại đều được ghi nhận ai thực hiện và vào lúc nào, nên tiến trình của từng biên bản luôn minh bạch và rõ ràng.",
        },
      ],
    },
    research: {
      title: "Dự án nghiên cứu cá nhân",
      stackTitle: "Công nghệ sử dụng",
      subtitle: "Trợ lý AI riêng cho tài liệu nội bộ",
      overview: "Tôi xây dựng Nimbus để nhân viên có thể hỏi đáp về tài liệu nội bộ mà không cần sao chép thông tin nhạy cảm vào chatbot công cộng. Dịch vụ AI trên cloud tính phí theo số token, nên đưa cả tệp dài hoặc nhiều tài liệu vào mỗi câu hỏi sẽ khiến chi phí tăng nhanh. Nimbus chỉ đưa cho mô hình vài đoạn trích liên quan nhất, và toàn bộ mô hình, từ hội thoại, embedding đến trích xuất thực thể, đều chạy trên máy chủ của doanh nghiệp qua Ollama. Nhờ vậy, tài liệu không rời khỏi hạ tầng nội bộ và chi phí không tăng theo độ dài tài liệu hay số câu hỏi.",
      question: "AI được làm gì thay người dùng?",
      finding: "Mỗi công cụ AI có thể gọi đều gắn với một chức năng và thao tác trong cùng mô hình RBAC bảo vệ REST API. Nimbus chỉ đưa cho mô hình những công cụ mà vai trò của người dùng cho phép, từ chối mọi lời gọi ngoài danh sách và kiểm tra lại quyền ngay trước khi chạy. Ví dụ, chỉ người có quyền quản lý tài khoản mới có thể nhờ AI liệt kê người dùng. Tìm kiếm tài liệu dùng RAG và trả kèm nguồn để người dùng đối chiếu. Hiện tại, quyền tìm kiếm áp dụng cho toàn bộ tài liệu đã lập chỉ mục; phân quyền theo từng tài liệu là bước tiếp theo.",
      components: {
        NimbusClient: "Giao diện Next.js hỗ trợ tải tệp lớn theo từng phần và theo dõi tiến độ lập chỉ mục. Khi người dùng đặt câu hỏi, ứng dụng nhận dần câu trả lời qua SSE và hiển thị nguồn để đối chiếu.",
        Nimbus: "API viết bằng ASP.NET Core gọi Qwen qua Ollama và lưu tệp trong MinIO. Thông tin tệp và sự kiện lập chỉ mục được ghi trong cùng một giao dịch PostgreSQL để hệ thống có thể gửi lại sự kiện nếu RabbitMQ tạm ngừng.",
        NimbusWorker: "Worker Python nhận sự kiện từ RabbitMQ, dùng MarkItDown để chuyển tệp sang Markdown rồi gửi vào LightRAG để lập chỉ mục. LightRAG lưu knowledge graph, các đoạn văn bản và vector bge-m3 trong PostgreSQL với pgvector. Worker cũng gỡ tài liệu đã xóa và xử lý các sự kiện gửi trùng.",
      },
    },
    education: { school: "Đại học FPT", major: "Kỹ thuật phần mềm" },
    contact: {
      title: "Liên hệ", download: "Tải CV (PDF)", email: "Gửi email", copy: "Sao chép địa chỉ", copied: "Đã sao chép",
      copyError: "Không sao chép được. Bạn có thể chọn địa chỉ email để sao chép.", top: "Về đầu trang",
    },
  },
};
