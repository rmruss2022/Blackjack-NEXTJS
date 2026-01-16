import { useContract, useContractEvents, useContractRead, useContractWrite, useThirdwebConnectedWalletContext } from "@thirdweb-dev/react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ThirdWebContextValue } from "../../services/types/ThirdWebTypes";
import { ethers } from "ethers";
import { DrawnCard } from "../../services/types/deckOfCardsTypes";
import { useGame } from "./GameContext";
import { GameHistoryItem } from "../../services/types/gameTypes";


const ThirdWebContext = createContext<ThirdWebContextValue>({} as ThirdWebContextValue);



export const use3rdWeb = () => useContext(ThirdWebContext);

export const ThirdWebProvider = ({children}: any) => {


    
    // const { data: contract } = useContract("0x6C701B7783787053177b6F6aeC0e64183eF27a35");
    // const { data: contract } = useContract("0x50A7ef5b695d0a9eBB327953e0aa9b37335D34c6");
    const {data: contract} = useContract("0x24E13c04e3516d24b2e6A8c6A92d6E2eb6005977");

    const {address : walletAddress} = useThirdwebConnectedWalletContext();
    const contractEvents = useContractEvents(contract, "PlayerHit");
    const [history, setHistory] = useState<GameHistoryItem[]>([]);
    const [gameStarted, setGameStarted] = useState<boolean>(false)

  

    // **
    // * Contract Read
    // **

    const { data: showTable, isLoading: isLoadingShowTable, error: errorShowTable } = useContractRead(
        contract, "ShowTable", [], {from: walletAddress});

    const { data: roundInProgress, isLoading: isLoadingRoundInProgress, error: errorRoundInProgress } = useContractRead(
        contract, "RoundInProgress", [], {from: walletAddress});
    
   
    useEffect(() => {
        console.log('round in p`rogress: ', roundInProgress, (showTable && showTable.showTable))
        if (!roundInProgress && showTable && showTable.showTable && !showTable.showTable.DealerMsg.toLowerCase().includes('turn')) {
            setHistory([
                {
                    outcome: showTable.showTable.DealerMsg, 
                    bet: parseInt(showTable.showTable.playerBet) / (10 ** 18),
                    datetime: new Date().toISOString()
                },
                ...history,
            ]);
        }
    }, [roundInProgress])
    // **
    // * Contract Write
    // **


    const { mutateAsync: startGame, isLoading: startGameIsLoading, error: startGameError } = useContractWrite(
        contract, "StartNewGame");
    const { mutateAsync: placeBet, isLoading: placeBetisLoading, error: placeBetError } = useContractWrite(
        contract,"PlaceBet");
    const { mutateAsync: hit, isLoading: hitisLoading, error: hitError } = useContractWrite(
        contract, "Hit");
    const { mutateAsync: stand, isLoading: standisLoading, error: standError } = useContractWrite(
        contract, "Stand");
    const  { mutateAsync: cashOut, isLoading: cashOutIsLoading, error: cashOutError } = useContractWrite(
        contract, "CashOut");
    const { mutateAsync: topUp, isLoading: topUpIsLoading, error: topUpError } = useContractWrite(
        contract, "TopUp");


    function useGetDrawnCard(cardNumber: number) {
        const [cardDetails, setCardDetails] = useState(() => generateCardDetails(cardNumber));
        
        useEffect(() => {
            // This ensures card details are only updated if cardNumber changes
            setCardDetails(generateCardDetails(cardNumber));
        }, [cardNumber]);
        
        return cardDetails;
        }

        function generateCardDetails(cardNumber: number): DrawnCard {

            // Define the suits and face cards
            const suits = ['CLUBS', 'DIAMONDS', 'SPADES', 'HEARTS'];
            const suitsShort = ['C', 'D', 'S', 'H'];
            const faceCards = ['0', 'K', 'Q', 'J'];
        
            // Validate the card number
            if (cardNumber === 0) {
                return {
                    code: '', // Left blank as requested
                    image: '/images/facedowncard.png',
                    images: {
                        svg: '', // Left blank as requested
                        png: '', // Left blank as requested
                    },
                    value: '0',
                    suit: 'CLUBS',
                };
            } else if (cardNumber < 1 || cardNumber > 11) {
                console.log('error invalid card number')
                return {} as DrawnCard
            }
        
        
            let cardValue: string;
            let cardValueShort: string;
            if (cardNumber === 1 || cardNumber === 11) {
                cardValue = 'ACE';
                cardValueShort = 'A';
            } else if (cardNumber === 10) {
                // Randomly select between King, Queen, Jack, or 10
                const randomIndex = Math.floor(Math.random() * faceCards.length);
                cardValueShort = faceCards[randomIndex];
                cardValue = '10'
            } else {
                cardValue = cardValueShort = cardNumber.toString();
            }
        
            // Randomly select a suit
            const suitIndex = Math.floor(Math.random() * suits.length);
            const suit = suits[suitIndex];
            const suitShort = suitsShort[suitIndex];
        
            // Construct the image URL
            const imageUrl = `https://deckofcardsapi.com/static/img/${cardValueShort}${suitShort}.png`;
            // console.log('card umber in getdrawncard', cardNumber, cardValue, cardValueShort, imageUrl)
    
            // Construct the DrawnCard object
            const drawnCard: DrawnCard = {
                code: '', // Left blank as requested
                image: imageUrl,
                images: {
                    svg: '', // Left blank as requested
                    png: '', // Left blank as requested
                },
                value: cardValue,
                suit: suit,
            };
        
            return drawnCard;
        }

    

    return (
        <ThirdWebContext.Provider value={{
            contract,
            showTable: {
                showTable,
                isLoadingShowTable,
                errorShowTable
            },
            roundInProgress : {
                roundInProgress,
                isLoadingRoundInProgress,
                errorRoundInProgress
            },
            startGame: {
                startGame,
                startGameIsLoading,
                startGameError
            },
            placeBet: {
                placeBet,
                placeBetisLoading,
                placeBetError
            },
            hit: {
                hit,
                hitisLoading,
                hitError
            },
            stand: {
                stand,
                standisLoading,
                standError
            },
            cashOut: {
                cashOut,
                cashOutIsLoading,
                cashOutError
            },
            topUp: {
                topUp,
                topUpIsLoading,
                topUpError
            },
            useGetDrawnCard,
            history, setHistory,
            gameStarted, setGameStarted

        }}>
            {children}
        </ThirdWebContext.Provider>
    )
}