// Enums
export enum JobType {
  TWO_MONTH_INTERN = 'TWO_MONTH_INTERN',
  TWO_MONTH_SUMMER_INTERNSHIP = 'TWO_MONTH_SUMMER_INTERNSHIP',
  SIX_MONTH_INTERN = 'SIX_MONTH_INTERN',
  SIX_MONTH_INTERN_FTE = 'SIX_MONTH_INTERN_FTE',
  FTE = 'FTE',
}

export enum AllowedGender {
  BOTH = 'BOTH',
  MALE = 'MALE',
  FEMALE = 'FEMALE',
}

export enum StudentCategory {
  GENERAL = 'GENERAL',
  SC = 'SC',
  ST = 'ST',
  OBC_NCL = 'OBC_NCL',
  OBC_CL = 'OBC_CL',
  EWS = 'EWS',
  PWD = 'PWD',
  INTERNATIONAL = 'INTERNATIONAL',
  OTHER = 'OTHER',
}

export enum StudentGender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
}

export enum DebarredStatus {
  YES = 'Yes',
  NO = 'No',
}

export enum CompanyTypes {
  TECH = 'TECH',
  NON_TECH = 'NON_TECH',
  CORE = 'CORE',
  OTHER = 'OTHER',
}

export enum CourseTypes {
  Undergraduate = 'Undergraduate',
  Postgraduate = 'Postgraduate',
}

export const JOB_STATUS_OPTIONS = [
  { value: 'all', label: 'All Statuses' },
  { value: 'open', label: 'Open' },
  { value: 'closed', label: 'Closed' },
] as const

export type JobStatusFilter = (typeof JOB_STATUS_OPTIONS)[number]['value']

export interface AllowedCourse {
  id: string
  jobPostId: string
  courseId: string
  cutoff: number | null
  course: Course
}

export interface AllowedBranch {
  id: string
  name: string
  courseId: string
}

// Basic Types
// Core Interfaces
export interface Company {
  id: string
  name: string
  category: string
  address: string
  website?: string | null
  createdAt: string
  updatedAt: string
  isDeleted: boolean
  jobPosts: Job[]
}

export interface CompanyResponse {
  companies: Company[]
  totalCount: number
}

export interface Job {
  id: string
  jobTitle: string
  jobDescription: string
  applicationOpen: string
  applicationClose: string
  gradYear: number
  allowedGender: AllowedGender
  pwdOnly: boolean
  jobType: JobType
  internStipend?: number | null
  fteCTC?: number | null
  tenthCutoff?: number | null
  twelfthCutoff?: number | null
  btechCutoff?: number | null
  mtechCutoff?: number | null
  bdesCutoff?: number | null
  baCutoff?: number | null
  maCutoff?: number | null
  bbaCutoff?: number | null
  mscCutoff?: number | null
  backlogCountAllowed?: number | null
  psu: boolean
  formLink?: string | null
  driveLink?: string | null
  isOpen: boolean
  openForPlaced?: boolean
  location: string
  recruiterName?: string | null
  recruiterEmail?: string | null
  createdAt?: string
  updatedAt?: string
  companyId: string
  company: Company
  allowedCourses: AllowedCourse[]
  allowedBranches: AllowedBranch[]
  lastChangeId: string
  lastChangeUser: User
}

//jobdatatable for admin
export interface JobDataTableMeta {
  viewJob: (job: Job) => void
  editJob: (job: Job) => void
  toggleJobStatus: (job: Job) => void
  shareJobApplicants?: (job: Job) => void
}
export interface JobPostPageSearchParams {
  companyId?: string
  isOpen?: boolean
  take?: number
  cursor?: string
  orderBy?: string
  sortDirection?: 'asc' | 'desc'
  jobType?: string
  openDate?: string
  closeDate?: string
  stipend?: string
  ctc?: string
}

export type ApplicationStatus =
  | 'SHORTLISTED'
  | 'APPLIED'
  | 'SELECTED'
  | 'REJECTED'
  | 'WITHDRAWN'

// TEMP

//application status
export interface ApplicationStatusHistory {
  id: string
  status: ApplicationStatus
  createdAt: string
  applicationId: string
}
export interface Application {
  id: string
  jobPostId: string
  jobPost: Job
  studentId: string
  student: Student
  status: ApplicationStatus
  currentStatus: string //Added for withdrawing applications
  resume1?: string | null
  resume2?: string | null
  resume3?: string | null
  resume: string //Added for See More Modal
  createdAt: string
  updatedAt: string
  lastChangeId: string
  lastChangeUser: User
  appliedAt: string
  statusHistory: ApplicationStatusHistory[]
}
export interface ApplicationPageSearchParams {
  currentStatus?: string
  jobPostId?: string
  jobType?: string
  jobTitle?: string
  studentEmail?: string
}
export interface ApplicationDataTableMeta {
  viewApplication: (application: Application) => void
}

export interface Notification {
  id: string
  companyName: string
  logoInitial?: string
  message: string
  postedOn: string
  contactEmail?: string
  priority?: 'Low' | 'Medium' | 'High'
  link?: string
}

// User & Auth Interfaces
export interface UserPublic {
  firstName: string
  lastName: string
  rollNo: string
  photo: string
  debarred?: {
    isActive: boolean
    reason: string
  }
}

export interface UserPublicProp {
  user: UserPublic
}

export interface User {
  id: string
  email: string
  isDeleted: boolean
  roleId: string
  role: {
    name: string
  }
  updatedAt: string
  createdAt: string
}

export interface Role {
  id: string
  name: string
  createdAt: string
  updatedAt: string
}

export interface LoginSuccessResponse {
  accessToken: string
  refreshToken: string
}

export interface ApiSuccessResponse {
  message?: string
}

export interface ApiErrorResponse {
  message?: string
  error?: string
}

// Forms & Actions
export interface FormSuccessResponse {
  message?: string
}

export interface FormActionState {
  error?: string
  message?: string
}

// Page Params & Meta
export interface UserPageSearchParams {
  email?: string
  roleName?: string
  isDeleted?: 'true' | 'false'
  cursor?: string
  direction?: 'next' | 'prev'
  take?: number
}

export interface CoursePageSearchParams {
  email?: string
  isDeleted?: 'true' | 'false'
}

export interface CompanyPageSearchParams {
  name?: string
  orderby?: string
  order?: 'asc' | 'desc'
  limit?: 'string'
  offset?: 'string'
  category?: string
  companyId?: string
  isOpen?: string
  cursor?: string
  direction?: string
  openForPlaced?: string
}

export interface StudentPageSearchParams {
  cursor?: string
  take?: number
  isDeleted?: boolean
  orderBy?: string
  sortDirection?: 'asc' | 'desc'
  branch?: Branch
  course?: Course
  placed?: boolean
}

export interface UserDataTableMeta {
  viewUser: (user: User) => void
  editUser: (user: User) => void
  toggleUserStatus: (user: User) => void
}

export interface CourseDataTableMeta {
  viewBranches: (course: Course) => void
  createBranch: (course: Course) => void
}

export interface CompanyDataTableMeta {
  viewCompany: (company: Company) => void
  editCompany: (company: Company) => void
  toggleCompanyStatus: (company: Company) => void
}

export interface StudentDataTableMeta {
  viewStudent: (student: Student) => void
  editStudent: (student: Student) => void
  toggleStudentStatus: (student: Student) => void
}

export interface Course {
  id: string
  name: string
  type: CourseTypes
}

export interface Branch {
  id: string
  name: string
  courseId: string
}

export interface Address {
  id: string
  line1: string
  line2: string
  state: string
  postalCode: number
  country: string
}

export interface Skills {
  id: string
  technicalSkills: string[]
  otherSkills: string[]
  projects: string[]
}

export interface AcademicDetails {
  id: string
  studentId: string
  tenthDetailsId: string | null
  twelfthDetailsId: string | null
  entranceExamRecordId: string | null
  undergradDetailsId: string | null
  postgradDetailsId: null
}

export interface Student {
  id: string
  userId: string
  user: User

  rollNo: string
  personalEmail?: string

  isRegistered: boolean

  firstName: string
  lastName: string
  fatherName: string
  motherName: string
  guardianName?: string | null
  photo?: string | null
  dob: string
  pwd: boolean

  gradYear: number

  courseId: string
  course: Course

  branchId: string
  branch: Branch

  category: StudentCategory
  gender: StudentGender
  citizenship: string
  placeOfBirth: string
  languagesKnown: string[]

  backlogsCount: number
  backlogSubjects: string[]

  currentAddressRecordId: string
  currentAddress: Address

  permanentAddressRecordId: string
  permanentAddress: Address

  skillsRecordId: string
  skills: Skills | null

  certificates: string[]
  internships: string[]
  offers: number
  placed: boolean

  mobile: string

  resume1?: string | null
  resume2?: string | null
  resume3?: string | null

  selectedIntern?: string | null
  selectedFTE?: string | null

  packageFTE?: number | null
  packageIntern?: number | null

  createdAt: string
  updatedAt: string

  academicRecord: AcademicDetails | null

  debarred?: {
    isActive: boolean
    reason: string
  }
}

export interface TenthDetails {
  id: string
  schoolName: string
  percentage: number
  passYear: number
  board: string
  subjects: string[]
}

export interface TwelfthDetails {
  id: string
  schoolName: string
  percentage: number
  passYear: number
  board: string
  subjects: string[]
}

export interface EntranceExam {
  id: string
  examName: string
  rank: number
  category: string
}

export interface Undergrad {
  id: string
  universityName: string
  passYear: number
  aggregate?: number
  backlogsCount: number
  backlogSubjects: string[]
  totalCreditsSecured: number
  sem1?: number
  sem2?: number
  sem3?: number
  sem4?: number
  sem5?: number
  sem6?: number
  sem7?: number
  sem8?: number
  sem9?: number
  sem10?: number
  sem1Credits: number
  sem2Credits: number
  sem3Credits: number
  sem4Credits: number
  sem5Credits: number
  sem6Credits: number
  sem7Credits: number
  sem8Credits: number
  sem9Credits: number
  sem10Credits: number
}

export interface AcademicRecord {
  id: string
  studentId: string

  tenthDetailsId: string
  tenthDetails: TenthDetails

  twelfthDetailsId: string
  twelfthDetails: TwelfthDetails

  undergradDetailsId: string | null
  undergradDetails: Undergrad | null

  postgradDetailsId: string | null
  postgradDetails: Undergrad | null

  extranceExamRecordId: string | null
  entranceExamDetails: EntranceExam | null
}

export interface PersonalInfo {
  firstName: string
  lastName: string
  email: string
  mobile: string
  dob: string
  gender: string
  rollNo: string
  fatherName: string
  motherName: string
  guardianName?: string | null
  citizenship: string
  category: string
  debarred?: boolean | null
  currentAddressRecordId: string
  currentAddressI: string
  currentAddressII: string
  currentState: string
  currentPostalCode: number
  currentCountry: string
  permanentAddressRecordId: string
  permanentAddressI: string
  permanentAddressII: string
  permanentState: string
  permanentPostalCode: number
  permanentCountry: string
}

export interface AcademicInfo {
  course: string
  branch: string
  universityName: string
  gradYear: number
  aggregateCGPA: number
  backlogSubjects: string[]
  semesterCGPA: number[]
  semesterCredits: number[]
  totalCreditsSecured: number
  entranceExamName: string
  entranceExamRank: number
  entranceExamCategory: string
  schoolXII: string
  boardXII: string
  percentageXII: number
  passingYearXII: number
  subjectsXII: string[]
  schoolX: string
  boardX: string
  percentageX: number
  passingYearX: number
  subjectsX: string[]
}

// R
export interface CompanyTable {
  id: string
  name: string
  jobPosts: number
  miscPosts: number
  handledBy: string
  recruiterName: string
  website: string
  recruiterEmail: string
  address: string
  isDeleted: boolean
  createdAt: string
  updatedAt: string
  category: string
}

export interface DebarredStudentDetails {
  id: string
  userId: string
  rollNo: string
  firstName: string
  lastName: string
  mobile: string
}

export interface DebarredEntry {
  id: string
  studentId: string
  adminId: string
  reason: string
  isActive: boolean
  revokedById: string | null
  revokedAt: string | null
  createdAt: string
  updatedAt: string
  student: DebarredStudentDetails // Nested student object
  admin: {
    // Basic admin details if needed
    id: string
    userId: string
    createdAt: string
    updatedAt: string
  }
}

export type UploadStatus = 'PENDING' | 'FAILED' | 'PROCESSED'

export interface StudentBatchUploadDetails {
  id: string
  fileName: string
  status: UploadStatus
  gradYear: number
  course: {
    name: string
  }
  branch: {
    name: string
  }
  uploadedBy: {
    email: string
  }
  createdAt: string
  errorCount: number
}

export type AcademicRecordUploadType = 'CURRENT' | 'GENERAL'

export interface AcademicRecordUploadDetails {
  id: string
  fileName: string
  status: UploadStatus
  type: AcademicRecordUploadType
  errorCount: number
  uploadedBy: {
    email: string
  }
  createdAt: string
}

export interface BulkDebarDetails {
  id: string
  fileName: string
  status: UploadStatus
  uploadedBy: {
    email: string
  }
  createdAt: string
  errorCount: number
}

export interface ApplicationsUpdateUploadDetails {
  id: string
  fileName: string
  status: UploadStatus
  updatedStatus: ApplicationStatus
  jobPostId: string
  uploadedBy: {
    email: string
  }
  createdAt: string
  errorCount: number
}

export type DebarredTableResponse = DebarredEntry[]

// Define search parameters specific to debarred students if needed
export interface DebarredPageSearchParams {
  studentRollNo?: string
  cursor?: string
  direction?: 'next' | 'prev'
  take?: string
}

export interface DebarredResponse {
  records: DebarredEntry[]
  totalCount: number
  nextCursor: string | null
  previousCursor: string | null
}

// Define the meta data structure for the Debarred DataTable
export interface DebarredDataTableMeta {
  removeDebarred?: (debarredEntry: DebarredEntry) => void
}

export interface RolesResponse {
  roles: Role[]
  totalCount: number
}

export interface RBACDataTableMeta {
  viewRoles?: (role: Role) => void
  editRoles?: (role: Role) => void
  deleteRole?: (role: Role) => void
}

export interface RolePermissionAssignment {
  id: string
  roleId: string
  permissionId: string
  createdAt: string
  updatedAt: string
  permission: Permissions
}

export type AssignedPermissionSet = RolePermissionAssignment[]

export interface Permissions {
  id: string
  entity: string
  action: string
  createdAt: string
  updatedAt: string
}

export interface PermissionsResponse {
  permissions: Permissions[]
  count: number
}

// --- Consolidated Log Types ---

// Application Logs
export enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

// Applog status to render status history in logentry

export interface LogEntry {
  id: string
  userId: string | null
  responseStatusCode: number
  requestPath: string
  requestBody: string
  objectIdentifier: string | null
  level: LogLevel
  action: string
  entity: string
  consoleOutput: string | null
  requestTime: string
  createdAt: string
  user: {
    email: string
  } | null
}

export interface LogsApiResponse {
  logs: LogEntry[]
  count: number
  nextCursor: string | null
  previousCursor: string | null
}

export interface LogPageSearchParams {
  take?: string
  cursor?: string
  direction?: 'next' | 'prev'
  level?: LogLevel
  action?: string
  entity?: string
  page?: string
}

export interface LogDataTableMeta {
  viewLog: (log: LogEntry) => void
}

// File Logs
export interface FileLog {
  id: string
  userId: string
  // ip: string
  entity: string
  fileName: string
  createdAt: string
  user: {
    email: string
  }
}

// System Logs
export enum SystemLogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

export interface SystemLogEntry {
  id: string
  processAction: string
  processEntity: string
  trigger: string
  triggerTime: string
  level: SystemLogLevel
  message: string
  createdAt: string
}

export interface SystemLogsApiResponse {
  logs: SystemLogEntry[]
  count: number
  nextCursor?: string | null
  previousCursor?: string | null
}

export interface SystemLogPageSearchParams {
  take?: string
  cursor?: string
  level?: SystemLogLevel
  action?: string
  entity?: string
  direction?: 'next' | 'prev'
}

export interface SystemLogDataTableMeta {
  viewLog: (log: SystemLogEntry) => void
}

export interface AuthUser {
  role: { name: string }
}
