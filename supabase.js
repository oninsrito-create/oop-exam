import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabase = createClient(
    "https://YOUR_PROJECT.supabase.co",
    "YOUR_PUBLIC_ANON_KEY"
);

window.saveResult = async function(data) {
    await supabase.from("exam_results").insert([data]);
    window.location.href = "result.html";
};
