
import s from './Sociais.module.css'

function Redesociais(){
  

  return (
    <>
      <div className={s.corpoSociais}>

        <div className={s.headerSociais}>
          <div className={s.iconsSociais}>
            <img src="" alt="" />
            <img src="" alt="" />
            <img src="" alt="" />
          </div>

          <div className={s.tituloSociais}>
            <h1>Redes Sociais</h1>
          </div>

        </div>

        <div className={s.conteudoSociais}>
          <div className={s.wrapSociais}>
            <div className={s.youtube}>
              <p></p>
              <img src="" alt="" />
            </div>
            <div className={s.twitter}>
              <p></p>
              <img src="" alt="" />
            </div>
            <div className={s.facebook}>
              <p></p>
              <img src="" alt="" />
            </div>
            <div className={s.instagram}>
              <p></p>
              <img src="" alt="" />
            </div>
          </div>
        </div>

        <div className={s.footerSociais}>
          <img src="" alt="" />
        </div>

      </div>   
    </>
  );
}

export default Redesociais
