import { usuarioDaSessao } from "../../../lib/sessao";
import { carregarTudo } from "../../../lib/transf";
import { versaoDe, dataIso } from "../../../lib/versao";

export const dynamic = "force-dynamic";

// Transferências + quem está ativo.
//  ?versao=xxx  -> se nada mudou desde essa versão, devolve só { naoMudou: true } (economiza tráfego)
//  ?de=aaaa-mm-dd&ate=aaaa-mm-dd -> só as transferências do período (usado pelos Indicadores do Controle)
export async function GET(req) {
  const usuario = await usuarioDaSessao();
  if (!usuario) return Response.json({ erro: "Faça login." }, { status: 401 });
  try {
    const u = new URL(req.url).searchParams;
    const { linhas, ativos } = await carregarTudo();
    const de = u.get("de"), ate = u.get("ate");
    if (de && ate) {
      const doPeriodo = linhas.filter((l) => { const d = dataIso(l.dt_transferencia) || dataIso(l.criado_em); return d && d >= de && d <= ate; });
      return Response.json({ linhas: doPeriodo, usuario });
    }
    const versao = versaoDe(linhas);
    if (u.get("versao") === versao) return Response.json({ naoMudou: true, versao, ativos, usuario });
    return Response.json({ linhas, ativos, usuario, versao });
  } catch (e) {
    return Response.json({ erro: e.message }, { status: 500 });
  }
}
