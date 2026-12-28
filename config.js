// 클라우드 동기화 설정 — Supabase 프로젝트를 만들면 아래 두 값을 채우세요.
// 비어 있으면 로컬 모드(localStorage)로만 동작합니다.
// records 테이블 스키마 예시:
//   create table records (
//     user_id uuid references auth.users not null,
//     date date not null,
//     data jsonb not null,
//     updated_at timestamptz default now(),
//     primary key (user_id, date)
//   );
//   alter table records enable row level security;
//   create policy "own records" on records
//     for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
window.SCOREBOARD_CONFIG = {
  SUPABASE_URL: "https://wofuqlxuilrdlvngkcyo.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_dnoy1CcQ1IvcQTwAueVggw_ItRQyEnN"
};
