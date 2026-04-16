export interface AttendanceRecordDto {
  studentId: number;
  status: "present" | "absent" | "late" | "leave";
}

export interface MarkAttendanceDto {
subjectId: number;
  teacherId: number;
  semesterId: number;
  sessionId: number;
  date?: string;
  period: number;
  records: AttendanceRecordDto[];
}