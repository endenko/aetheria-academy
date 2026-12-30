-- Aetheria Academy Migration 0002: Row Level Security (RLS) & RBAC Policies

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiment_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classrooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classroom_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignment_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tutor_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Profiles: users read/update only their own profile
CREATE POLICY "profiles_self_select" ON public.profiles
  FOR SELECT USING (auth.uid() = auth_user_id);

CREATE POLICY "profiles_self_update" ON public.profiles
  FOR UPDATE USING (auth.uid() = auth_user_id);

-- Experiments & Notes: strictly isolated to the owner student
CREATE POLICY "experiments_owner_all" ON public.experiment_sessions
  FOR ALL USING (
    user_id IN (SELECT id FROM public.profiles WHERE auth_user_id = auth.uid())
  );

CREATE POLICY "notes_owner_all" ON public.notes
  FOR ALL USING (
    user_id IN (SELECT id FROM public.profiles WHERE auth_user_id = auth.uid())
  );

CREATE POLICY "quiz_attempts_owner_all" ON public.quiz_attempts
  FOR ALL USING (
    user_id IN (SELECT id FROM public.profiles WHERE auth_user_id = auth.uid())
  );

-- Classrooms: teachers manage their classrooms; enrolled students view only authorized classrooms
CREATE POLICY "classrooms_teacher_or_member_select" ON public.classrooms
  FOR SELECT USING (
    teacher_id IN (SELECT id FROM public.profiles WHERE auth_user_id = auth.uid())
    OR id IN (
      SELECT cm.classroom_id FROM public.classroom_members cm
      JOIN public.profiles p ON p.id = cm.user_id
      WHERE p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "classrooms_teacher_manage" ON public.classrooms
  FOR ALL USING (
    teacher_id IN (SELECT id FROM public.profiles WHERE auth_user_id = auth.uid())
  );

CREATE POLICY "assignments_classroom_authorized" ON public.assignments
  FOR SELECT USING (
    classroom_id IN (
      SELECT id FROM public.classrooms WHERE teacher_id IN (SELECT id FROM public.profiles WHERE auth_user_id = auth.uid())
      UNION
      SELECT cm.classroom_id FROM public.classroom_members cm
      JOIN public.profiles p ON p.id = cm.user_id
      WHERE p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "submissions_student_or_teacher" ON public.assignment_submissions
  FOR SELECT USING (
    student_id IN (SELECT id FROM public.profiles WHERE auth_user_id = auth.uid())
    OR assignment_id IN (
      SELECT a.id FROM public.assignments a
      JOIN public.classrooms c ON c.id = a.classroom_id
      JOIN public.profiles p ON p.id = c.teacher_id
      WHERE p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "notifications_owner_all" ON public.notifications
  FOR ALL USING (
    user_id IN (SELECT id FROM public.profiles WHERE auth_user_id = auth.uid())
  );
