
import React, { useState, useCallback, useEffect } from 'react';
import { ZodiacSign, TarotCardData } from './types';
import { ZODIAC_SIGNS, APP_TITLE, TAROT_POSITIONS } from './constants';
import { getDailyHoroscope, getTarotReading, generateZodiacFlower, checkApiKey } from './services/geminiService';
import ZodiacSelector from './components/ZodiacSelector';
import HoroscopeDisplay from './components/HoroscopeDisplay';
import TarotReadingDisplay from './components/TarotReadingDisplay';
import FlowerDisplay from './components/FlowerDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './components/LandingPage';

const App: React.FC = () => {
  const [hasProceeded, setHasProceeded] = useState<boolean>(false);
  const [selectedSign, setSelectedSign] = useState<ZodiacSign | null>(null);
  const [horoscope, setHoroscope] = useState<string | null>(null);
  const [tarotCards, setTarotCards] = useState<TarotCardData[] | null>(null);
  const [flowerImageUrl, setFlowerImageUrl] = useState<string | null>(null);

  const [isLoadingHoroscope, setIsLoadingHoroscope] = useState<boolean>(false);
  const [isLoadingTarot, setIsLoadingTarot] = useState<boolean>(false);
  const [isLoadingFlower, setIsLoadingFlower] = useState<boolean>(false);

  const [errorHoroscope, setErrorHoroscope] = useState<string | null>(null);
  const [errorTarot, setErrorTarot] = useState<string | null>(null);
  const [errorFlower, setErrorFlower] = useState<string | null>(null);
  const [apiKeyError, setApiKeyError] = useState<string | null>(null);

  useEffect(() => {
    if (hasProceeded) {
      const apiKeyStatus = checkApiKey();
      if (apiKeyStatus.error) {
        setApiKeyError(apiKeyStatus.message);
      }
    }
  }, [hasProceeded]);

  const fetchInsights = useCallback(async (sign: ZodiacSign) => {
    if (apiKeyError) return;

    setIsLoadingHoroscope(true);
    setIsLoadingTarot(true);
    setIsLoadingFlower(true);
    setErrorHoroscope(null);
    setErrorTarot(null);
    setErrorFlower(null);
    setHoroscope(null);
    setTarotCards(null);
    setFlowerImageUrl(null);

    try {
      const horoscopeData = await getDailyHoroscope(sign);
      setHoroscope(horoscopeData);
    } catch (e: any) {
      setErrorHoroscope(e.message || 'Failed to fetch horoscope.');
    } finally {
      setIsLoadingHoroscope(false);
    }

    try {
      const tarotData = await getTarotReading(sign);
      // Ensure tarotData is an array and has the expected structure, map positions
      if (Array.isArray(tarotData) && tarotData.length > 0) {
         const positionedTarotData = tarotData.slice(0, TAROT_POSITIONS.length).map((card, index) => ({
          ...card,
          position: TAROT_POSITIONS[index] || `Card ${index + 1}`
        }));
        setTarotCards(positionedTarotData);
      } else {
        // Handle cases where tarotData is not as expected
        setTarotCards([]); // Set to empty array or handle as error
        setErrorTarot('Tarot reading format was unexpected. The stars might be shy today!');
      }
    } catch (e: any) {
      setErrorTarot(e.message || 'Failed to fetch tarot reading.');
    } finally {
      setIsLoadingTarot(false);
    }

    try {
      const flowerData = await generateZodiacFlower(sign);
      setFlowerImageUrl(flowerData);
    } catch (e: any) {
      setErrorFlower(e.message || 'Failed to generate cosmic flower.');
    } finally {
      setIsLoadingFlower(false);
    }
  }, [apiKeyError]);

  const handleSignSelect = (sign: ZodiacSign) => {
    setSelectedSign(sign);
    fetchInsights(sign);
  };

  const handleProceed = () => {
    setHasProceeded(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 text-slate-100 items-center p-4 sm:p-6">
      {!hasProceeded ? (
        <LandingPage onProceed={handleProceed} />
      ) : (
        <>
          <Header title={APP_TITLE} />
          <main className="container mx-auto w-full max-w-4xl flex-grow">
            {apiKeyError && (
              <div className="my-8">
                <ErrorDisplay message={apiKeyError} />
              </div>
            )}
            {!apiKeyError && (
              <>
                <ZodiacSelector
                  signs={ZODIAC_SIGNS}
                  selectedSign={selectedSign}
                  onSignSelect={handleSignSelect}
                />

                {selectedSign && (
                  <div className="mt-8 space-y-12">
                    {/* Horoscope Section */}
                    <section id="horoscope" className="bg-slate-800 bg-opacity-50 backdrop-blur-md p-6 rounded-xl shadow-2xl transform hover:scale-102 transition-transform duration-300">
                      <h2 className="text-3xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                        Daily Horoscope for {selectedSign}
                      </h2>
                      {isLoadingHoroscope && <div className="flex justify-center py-4"><LoadingSpinner /></div>}
                      {errorHoroscope && <ErrorDisplay message={errorHoroscope} />}
                      {horoscope && !isLoadingHoroscope && <HoroscopeDisplay text={horoscope} />}
                    </section>

                    {/* Tarot Reading Section */}
                    <section id="tarot" className="bg-slate-800 bg-opacity-50 backdrop-blur-md p-6 rounded-xl shadow-2xl transform hover:scale-102 transition-transform duration-300">
                      <h2 className="text-3xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
                        9-Card Tarot Reading
                      </h2>
                      {isLoadingTarot && <div className="flex justify-center py-4"><LoadingSpinner /></div>}
                      {errorTarot && <ErrorDisplay message={errorTarot} />}
                      {tarotCards && !isLoadingTarot && <TarotReadingDisplay cards={tarotCards} />}
                    </section>

                    {/* Magical Flower Section */}
                    <section id="flower" className="bg-slate-800 bg-opacity-50 backdrop-blur-md p-6 rounded-xl shadow-2xl transform hover:scale-102 transition-transform duration-300">
                      <h2 className="text-3xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                        Your Cosmic Bloom
                      </h2>
                      {isLoadingFlower && <div className="flex justify-center py-4"><LoadingSpinner /></div>}
                      {errorFlower && <ErrorDisplay message={errorFlower} />}
                      {flowerImageUrl && !isLoadingFlower && <FlowerDisplay imageUrl={flowerImageUrl} altText={`Magical flower for ${selectedSign}`} />}
                    </section>
                  </div>
                )}
              </>
            )}
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;
