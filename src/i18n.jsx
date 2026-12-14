import EXTRA from './i18nExtra.js';
import {createContext,useContext,useState,useEffect} from 'react';
const PT={'Ride':'Viagem','Delivery':'Entrega','Earn':'Ganhar','Business':'Empresas','Company':'Empresa','Log in':'Entrar','Sign up':'Criar conta','Log out':'Sair','Dashboard':'Painel',
'Book a ride':'Reservar viagem','Get a safe, reliable ride in Luanda.':'Viaje com segurança e fiabilidade em Luanda.','Pickup':'Partida','Destination':'Destino','Add stop':'Adicionar paragem','Schedule ride':'Agendar viagem',
'Choose a ride':'Escolha a viagem','Payment':'Pagamento','Cash':'Dinheiro','Card':'Cartão','Estimated fare':'Tarifa estimada','Pickup time':'Chegada','Estimated trip':'Duração','Arrives in':'Chega em',
'Everyday, affordable rides':'Viagens económicas do dia a dia','More space, extra comfort':'Mais espaço e conforto','Up to 6 passengers':'Até 6 passageiros','Book':'Reservar','Send a package':'Enviar encomenda',
'Sender':'Remetente','Recipient':'Destinatário','Full name':'Nome completo','Phone':'Telefone','Parcel type':'Tipo de encomenda','Weight (kg)':'Peso (kg)','Notes for courier':'Notas para o estafeta','Choose a courier':'Escolha o estafeta',
'Bicycle':'Bicicleta','Motorcycle':'Mota','Car':'Carro','Confirm delivery':'Confirmar entrega','Pickup address':'Morada de recolha','Drop-off address':'Morada de entrega',
'Move your business forward':'Faça o seu negócio avançar','Reliable corporate transport and delivery solutions for people, goods and everyday business operations across Luanda.':'Soluções fiáveis de transporte e entregas para pessoas, mercadorias e operações diárias em Luanda.',
'Get started':'Começar','Corporate Rides':'Viagens Corporativas','Merchant Deliveries':'Entregas para Comerciantes','Business Logistics':'Logística Empresarial','Drive with us':'Conduza connosco',
'Earn on your terms':'Ganhe à sua maneira','Apply now':'Candidatar-se','Car drivers':'Motoristas','Motorcycle riders':'Motociclistas','Bicycle couriers':'Estafetas de bicicleta',
'Email':'Email','Password':'Palavra-passe','Create account':'Criar conta','Welcome back':'Bem-vindo de volta','My trips':'As minhas viagens','No orders yet':'Ainda sem pedidos','Book your first ride':'Reserve a sua primeira viagem',
'Order confirmed':'Pedido confirmado','Track order':'Acompanhar pedido','Driver on the way':'Motorista a caminho','On trip':'Em viagem','Arrived':'Chegou','Delivered':'Entregue','Cancel order':'Cancelar pedido',
'About us':'Sobre nós','Safety':'Segurança','Contact':'Contacto','Careers':'Carreiras','Required field':'Campo obrigatório','Invalid phone. Use 9XX XXX XXX.':'Telefone inválido. Use 9XX XXX XXX.','Invalid email':'Email inválido','Min. 6 characters':'Mín. 6 caracteres',
'Choose a place in Luanda':'Escolha um local em Luanda','Pickup and destination must differ':'Partida e destino têm de ser diferentes','Something went wrong. Try again.':'Algo correu mal. Tente novamente.','Searching…':'A procurar…','No places found':'Nenhum local encontrado',
'Date':'Data','Time':'Hora','Now':'Agora','Cash or Card':'Dinheiro ou Cartão','Language':'Idioma','Order not found':'Pedido não encontrado','Back home':'Voltar ao início','Phone number':'Número de telefone','Find a place':'Procurar local'};
const C=createContext();
export const I18nProvider=({children})=>{const [lang,setLang]=useState(localStorage.lang||'pt');
useEffect(()=>{localStorage.lang=lang;document.documentElement.lang=lang},[lang]);
const t=s=>lang==='pt'?(PT[s]||EXTRA[s]||s):s;
const aoa=n=>'AOA '+new Intl.NumberFormat(lang==='pt'?'pt-AO':'en-US').format(n);
return <C.Provider value={{lang,setLang,t,aoa}}>{children}</C.Provider>};
export const useI18n=()=>useContext(C);
export const fmtPhone=v=>{const d=v.replace(/\D/g,'').replace(/^244/,'').slice(0,9);return d.replace(/(\d{3})(\d{0,3})(\d{0,3})/,(_,a,b,c)=>[a,b,c].filter(Boolean).join(' '))};
export const validPhone=v=>/^9\d{8}$/.test(v.replace(/\s/g,''));
