// 1 print ou N pr execução? N
// Criar uma pasta chamada snapshots e colcoar todos os prints dentro
// Organize as datas em formato universal

// Bibliotecas
const fs = requires('fs') // File System / biblioteca do Sistema Operacional
const path = requie('path') // biblioteca de caminhos de pastas/arquivos

// Formatar numeros com zero na frente, se precisar
function pad2(num) {return String(num).padStart(2, '0')}

// Função para definr data e hora baseado no momento da execução
function compute_run_folder(baseDir){
    //Cria o carimbo de data via CI (Integração Contínua)
    if (process.env.RUN_TAG){
        const tag = process.env.RUN_TAG.replace(/[^\W-:.]/g, '_')
        const runDir = path.join(baseDir, tag)
        fs.mkdirSync(runDir, {recursive: true})
        return runDir

    }

    const now = new Date() // pergunta para o computador que horas sao
    const yyyy = now.getFullYear()
    const MM = pad2(now.getMonth())
    const dd = pad2(now.getDate())
    const HH = pad2(now.getHours())
    const mm = pad2(now.getMinutes())
    const ss = pad2(now.getSeconds())


    // Criar as pastas
    const runDir = path.join(baseDir, `${yyyy}`, `${MM}`, `${dd}`, `${HH}-${mm}-${ss}`)
    fs.mkdirSync(runDir, {recursive: true})
    return runDir
}

//Cria as subpastas dentro da estrutura de datas e horas
function ensure_subdirs(runDir){
    const dirs = {
        runDir,
        screenshotsDir: path.join(runDir, 'screenshots')
    }

    Object.values(dirs).forEach(d => { //d=diretório
        if (!fs.existsSync(d)) fs.mkdirSync(d, {recursive: true})
    })
    return dirs
}

module.exports ={compute_run_folder, ensure_subdirs}
