---
title: Database Schema & RLS
tags: [database, postgresql, supabase, rls]
---

# Lược đồ Cơ sở dữ liệu PostgreSQL & RLS

Xem file SQL thực thi tại `supabase/migrations/0001_initial_schema.sql` và `supabase/migrations/0002_rls_policies.sql`.

## 8 Nhóm bảng dữ liệu
1. **User Management**: `profiles`, `roles`, `user_roles`, `student_profiles`, `teacher_profiles`, `user_preferences`, `user_sessions_metadata`
2. **Educational Content**: `grades`, `subjects`, `chapters`, `lessons`, `lesson_sections`, `curriculum_mappings`, `concepts`, `concept_relationships`, `formulas`, `formula_variables`, `formula_examples`, `scientific_units`, `educational_sources`, `scientists`, `historical_events`
3. **Simulation Management**: `simulations`, `simulation_versions`, `simulation_parameters`, `simulation_presets`, `simulation_steps`, `simulation_challenges`, `experiment_sessions`, `experiment_results`, `experiment_snapshots`, `experiment_predictions`
4. **Chemistry Data**: `chemical_elements`, `chemical_compounds`, `molecular_models`, `chemical_equations`, `virtual_reaction_scenarios`, `indicators`
5. **Learning Progress**: `lesson_progress`, `learning_history`, `bookmarks`, `notebooks`, `notes`, `quizzes`, `questions`, `question_options`, `quiz_attempts`, `student_answers`, `concept_mastery`, `learning_recommendations`
6. **Gamification**: `achievements`, `user_achievements`, `xp_transactions`, `academy_levels`, `daily_missions`, `user_missions`, `learning_streaks`, `inventory_items`, `user_inventory`, `room_customizations`
7. **Classroom Management**: `classrooms`, `classroom_members`, `assignments`, `assignment_submissions`, `classroom_polls`, `classroom_poll_answers`, `classroom_sessions`, `teacher_feedback`
8. **AI & System**: `tutor_sessions`, `tutor_messages`, `knowledge_documents`, `content_reviews`, `notifications`, `audit_logs`, `system_settings`
