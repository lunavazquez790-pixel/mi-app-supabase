const { createClient } = require("@supabase/supabase-js")

const supabaseUrl = 'https://xaxnpbyjehrhpahsvqlj.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhheG5wYnlqZWhyaHBhaHN2cWxqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4NTI1NjgsImV4cCI6MjA5NDQyODU2OH0.EKvk6hdML5KY9KdsE6WyWGi66pSKARhHDlCC8t_5NLs'
const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
    const { data, error } = await supabase
    .from('Estudiantes')
    .select("*")

    if (error) {
        console.error('Error: ', error)
    } else {
        console.log('Datos: ', data)
    }
}

obtenerEstudiantes()