import React from 'react';
import { ConnectWallet } from "@thirdweb-dev/react";
import { Bonbon , Miltonian} from 'next/font/google'
import { ColorRing } from 'react-loader-spinner';
import { use3rdWeb } from './ThirdWebContext';

const bonbon = Bonbon({
  weight: '400',
  subsets: ['latin'],
})

const Header = () => {

    const {hit, stand, placeBet} = use3rdWeb()
    
return (
    <div className="w-[900px] flex items-center border-0 h-[60px] fixed top-0">
        <div className="flex-grow">
            <ColorRing
                visible={hit.hitisLoading || stand.standisLoading || placeBet.placeBetisLoading}
                height="60"
                width="60"
                ariaLabel="color-ring-loading"
                wrapperStyle={{}}
                wrapperClass="color-ring-wrapper"
                colors={['white', 'white', 'white', 'white', 'white']}
            />
        </div>
            <p className={`${bonbon.className} text-4xl font-bold text-white mx-auto absolute w-full text-center`}>Bitcoin Blackjack</p>
            <div className="flex-grow"></div>
            <div className="ml-auto z-10">
                <ConnectWallet />
        </div>
    </div>
    )
}

export default Header;