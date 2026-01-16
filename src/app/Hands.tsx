import React, { useContext } from 'react'
import { Bonbon , Miltonian} from 'next/font/google'
import { useGame } from './GameContext'
import { DrawnCard } from '../../services/types/deckOfCardsTypes';
import Image from 'next/image'
// import { useGetDrawnCard } from '../../services/ThirdWebService';
import { use3rdWeb } from './ThirdWebContext';

const miltonian = Miltonian({
    weight: '400',
    subsets: ['latin'],
  })

export const Hand = ({ cards }: {cards: DrawnCard[]}) => {
    return (
      <div className='flex gap-2'>
        {cards.map((card: DrawnCard, index: number) => (
          <Image key={index} src={card.image || ''} alt='' width={70} height={80}  />
        ))}
      </div>
    );
  };

  const PlayerHand = () => {
    const { showTable, useGetDrawnCard } = use3rdWeb();
    // Determine card numbers or default to 0 (indicating an invalid card)
    // Determine card numbers or default to 0 (indicating an invalid card)
    const playerCard1Number = showTable.showTable ? parseInt(showTable.showTable.PlayerCard1) : 0;
    const playerCard2Number = showTable.showTable ? parseInt(showTable.showTable.PlayerCard2) : 0;
    const playerNewCardNumber = showTable.showTable ? parseInt(showTable.showTable.PlayerNewCard) : 0;

    // Always call hooks but pass a value that will result in an invalid card if the condition isn't met
    const playerCard1 = useGetDrawnCard(playerCard1Number).image || '/images/facedowncard.png';
    const playerCard2 = useGetDrawnCard(playerCard2Number).image || '/images/facedowncard.png';
    const playerNewCard = useGetDrawnCard(playerNewCardNumber).image || '/images/facedowncard.png';

    return (
      <div className='gap-2 flex flex-col mt-2'>
          <h2 className={`${miltonian.className} text-center text-white`}>Player: {showTable.showTable && showTable.showTable.playerCount}</h2>
          <div className='flex gap-2'>
            <Image key={0} src={playerCard1} alt='' width={70} height={80} />
            <Image key={1} src={playerCard2} alt='' width={70} height={80} />
            {playerNewCardNumber != 0 && <Image key={2} src={playerNewCard} alt='' width={70} height={80} />}
          </div>
      </div>
    );
  }
  
  const DealerHand = () => {
    const { showTable, useGetDrawnCard } = use3rdWeb();
    // Always call the hook with the actual card numbers or 0.
    const dealerCard1Number = showTable.showTable ? parseInt(showTable.showTable.DealerCard1) : 0;
    const dealerCard2Number = showTable.showTable ? parseInt(showTable.showTable.DealerCard2) : 0;
    const dealerNewCardNumber = showTable.showTable ? parseInt(showTable.showTable.DealerNewCard) : 0;

    // The hook is now always called a fixed number of times regardless of conditions.
    const dealerCard1 = useGetDrawnCard(dealerCard1Number).image;
    const dealerCard2 = useGetDrawnCard(dealerCard2Number).image;
    const dealerNewCard = useGetDrawnCard(dealerNewCardNumber).image;

    return (
      <div className='flex-col flex gap-2 mt-2'>
          <h2 className={`${miltonian.className} text-center text-white`}>Dealer {showTable.showTable && showTable.showTable['DealerMsg']}</h2>
          <div className='flex gap-2'>
            <Image key={0} src={dealerCard1} alt='' width={70} height={80} />
            <Image key={1} src={dealerCard2} alt='' width={70} height={80} />
            {dealerNewCardNumber !== 0 && <Image key={2} src={dealerNewCard} alt='' width={70} height={80} />}
          </div>
      </div>
    );
  
                    }

export  {PlayerHand, DealerHand};