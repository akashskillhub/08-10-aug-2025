export type Employee = {
    id: number
    name: string
    email: string
    mobile: string
    profilePic: string | null
    password: string
    department: string | null
    jobRole: string | null
    doj: Date | null
    dob: Date | null
    isDelete: boolean | null
}

export type UPDATE_PROFILE_REQUEST = {
    id?: number
    name: string
    email: string
    mobile: string
    profile: FileList | undefined
}
export type UPDATE_PROFILE_RESPONSE = { message: string }

export type REGISTER_EMPLOYEE_REQUEST = {
    id?: number
    name: string
    email: string
    mobile: string
    profile?: FileList | undefined
    department: string
    jobRole: string
    doj: Date
    dob: Date
}
export type REGISTER_EMPLOYEE_RESPONSE = { message: string }

export type READ_EMPLOYEE_REQUEST = void
export type READ_EMPLOYEE_RESPONSE = {
    message: string,
    result?: Employee[]
}

export type UPDATE_EMPLOYEE_REQUEST = {
    id?: number
    name: string
    email: string
    mobile: string
    profile: FileList | undefined
    password: string
    department: string
    jobRole: string
    doj: Date
    dob: Date
    isDelete: boolean
}
export type UPDATE_EMPLOYEE_RESPONSE = { message: string }

export type DELETE_EMPLOYEE_REQUEST = { id: number }
export type DELETE_EMPLOYEE_RESPONSE = { message: string }

export type RESTORE_EMPLOYEE_REQUEST = { id: number }
export type RESTORE_EMPLOYEE_RESPONSE = { message: string }
