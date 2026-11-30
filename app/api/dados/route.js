import { usuarioDaSessao } from "../../../lib/sessao";
import { carregarTudo, presencaSePreciso } from "../../../lib/transf";
import { versaoDe, dataIso } from "../../../lib/versao";

export const dynamic = "force-dynamic";

// Transferências + quem está ativo.
//  ?fresco=1   -> lê a planilha agora (ignora o cache de 20s)
//  ?presenca=1 -> também marca quem está usando (no máximo uma gravação a cada 2 min por pessoa)
//  ?versao=xxx  -> se nada mudou desde essa versão, devolve só { naoMudou: true } (economiza tráfego)
//  ?de=aaaa-mm-dd&ate=aaaa-mm-dd -> só as transferências do período (usado pelos Indicadores do Controle)
export async function GET(req) {
  const usuario = await usuarioDaSessao();
  if (!usuario) return Response.json({ erro: "Faça login." }, { status: 401 });
  try {
    const u = new URL(req.url).searchParams;
    const dados = await carregarTudo({ fresco: u.get("fresco") === "1" });
    const { linhas } = dados;
    const de = u.get("de"), ate = u.get("ate");
    if (de && ate) {
      const doPeriodo = linhas.filter((l) => { const d = dataIso(l.dt_transferencia) || dataIso(l.criado_em); return d && d >= de && d <= ate; });
      return Response.json({ linhas: doPeriodo, usuario });
    }
    // quem abriu o site está "ativo" (antes era uma chamada separada, /api/presenca, a cada minuto)
    if (u.get("presenca") === "1") { try { await presencaSePreciso(usuario, dados); } catch {} }
    const ativos = dados.ativos;
    const versao = versaoDe(linhas);
    if (u.get("versao") === versao) return Response.json({ naoMudou: true, versao, ativos, usuario });
    return Response.json({ linhas, ativos, usuario, versao });
  } catch (e) {
    return Response.json({ erro: e.message }, { status: 500 });
  }
}
