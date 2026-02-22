'use client';
import { useEffect } from 'react';

//components
import IconeComponent from '@/components/Icons';
import NewShopFileInput from '@/components/Shops/InputFileShop';
import NewShopInputComponent from '@/components/Shops/InputField';
import LoaderPageComponent from '@/components/LoaderPageComponent';
import Linecomponent from '@/components/Line';

//States and Datas
import { useAtom, useAtomValue } from 'jotai';
import { UpdateShopDatas } from '@/states/Shop';
import { AuthSessionDatas } from '@/states/Authentification';

//Icones
import { FaImage } from 'react-icons/fa6';
import Image from 'next/image';
import { ImageDown } from 'lucide-react';

//Types and Constants

const ShopDatasView = () => {
  // Atoms
  const Authsession = useAtomValue(AuthSessionDatas); // Session datas
  const [UpdateShopCredentials, setUpdateShopCredentials] =
    useAtom(UpdateShopDatas);

  useEffect(() => {
    // save Datas
    if (Authsession?.shop) {
      console.log('---- Shop Credentials ---');
      console.log(Authsession?.shop);
      setUpdateShopCredentials(Authsession?.shop);
    }
  }, [Authsession?.shop]);

  // constants
  const InfosShopDatasDatas = [
    {
      label: 'Nom de la Boutique',
      placeholder: 'Entrez le nom de votre boutique',
      message: '',
      isTexteArea: false,
      onChange: (caption: string) => {
        setUpdateShopCredentials((lastValue) => ({
          ...lastValue,
          designation: caption,
        }));
      },
      defaultValue: UpdateShopCredentials?.designation,
      isRequired: true,
    },
    {
      label: 'Description',
      placeholder: 'Entrez une petite Bio',
      message: `Prenez un instant pour décrire votre boutique : ce que vous vendez, votre clientèle, vos valeurs…
Votre Assistant s’en servira pour mieux vous représenter.`,
      isTexteArea: true,
      onChange: (caption: string) => {
        setUpdateShopCredentials((lastValue) => ({
          ...lastValue,
          description: caption,
        }));
      },
      defaultValue: UpdateShopCredentials?.description,
      isRequired: true,
    },
  ];

  return (
    <>
      {!Authsession?.shop ? (
        <>
          <LoaderPageComponent />
        </>
      ) : (
        <div className='w-full h-full pb-4 xl:overflow-y-scroll'>
          <div className='w-full flex flex-col p-[12px] smd:p-[32px] smd:py-[32px] gap-4 exl:w-[80%] mb-4 h-fit rounded-[10px] bg-white dark:bg-brand-neutral-800'>
            <div className='w-full  font-PopBold smd:text-[18px] text-brand-neutral-800 dark:text-brand-neutral-50'>
              Profile de la Boutique
            </div>
            <div className=' flex flex-col gap-8'>
              <div className='w-full flex flex-col gap-3'>
                <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-2xl'>
                  {`Ajouter, modifier ou améliorez les informations essentielles de votre boutique.`}
                </span>
              </div>
              <div className='flex flex-col smd:flex-col gap-[18px]'>
                {InfosShopDatasDatas.map((item, index) => (
                  <NewShopInputComponent
                    key={`${item.label}_${index}`}
                    label={item.label}
                    Placeholder={item.placeholder}
                    message={item.message}
                    isTextArea={item.isTexteArea}
                    onchange={item.onChange}
                    defaultValue={item.defaultValue}
                    isRequired={item.isRequired}
                  />
                ))}
              </div>

              <Linecomponent />

              <div className='w-full flex flex-col gap-3'>
                <div className='w-full  font-PopBold smd:text-[18px] text-brand-neutral-800 dark:text-brand-neutral-50'>
                  Visuels de la Boutique
                </div>
                <div className='w-full flex flex-col gap-3'>
                  <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-2xl'>
                    {`Personnalisez votre boutique en ajoutant un logo et une image de couverture.`}
                  </span>
                </div>
              </div>
              <div className='flex flex-col gap-2'>
                <label className='font-sansSemi text-Brand-neutral-800 dark:text-Brand-neutral-50  text-[14px]'>
                  Logo de la boutique
                </label>
                <div className='w-full flex flex-col gap-3 items-center justify-between'>
                  <div className='w-full flex pt-3 gap-4 items-start justify-between'>
                    <div className='min-w-fit w-fit flex flex-col gap-1 '>
                      <div>
                        {Authsession?.shop?.logo?.secureCloudUrl ||
                        UpdateShopCredentials?.logo?.secureCloudUrl ? (
                          <Image
                            className={`min-h-[85px] min-w-[85px] w-[85px] h-[85px] rounded-[14px] object-cover`}
                            width={500}
                            height={500}
                            alt='shop logo'
                            src={
                              UpdateShopCredentials?.logo?.secureCloudUrl ??
                              Authsession?.shop?.logo?.secureCloudUrl ??
                              '/avatars/4.png'
                            }
                            priority
                          />
                        ) : (
                          <div className='min-h-[85px] min-w-[85px] w-[85px] h-[85px] flex items-center justify-center bg-brand-neutral-200 dark:bg-brand-neutral-400/30 rounded-[14px]'>
                            <ImageDown className='text-brand-neutral-600  dark:text-brand-neutral-200/70 w-4 h-4' />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className='w-full flex flex-col gap-1 '>
                      <NewShopFileInput
                        onchange={(file) =>
                          setUpdateShopCredentials((lastValue) => ({
                            ...lastValue,
                            logo: file,
                          }))
                        }
                      />
                      <>
                        {UpdateShopCredentials?.logo?.secureCloudUrl && (
                          <div className='flex items-center justify-between w-full gap-2'>
                            <div className='flex items-center gap-1'>
                              <IconeComponent
                                color='text-brand-neutral-400 dark:text-brand-neutral-200'
                                size='13'
                                icone={<FaImage />}
                              />
                              <span className='text-brand-accent-500 dark:text-brand-accent-400 font-PopRegular text-[12px] Linecomponent-clamp-1 w-fit max-w-full'>
                                {`${UpdateShopCredentials?.logo?.localUrl}`}
                              </span>
                            </div>

                            <button
                              className='hover:opacity-70 hover:cursor-pointer text-brand-error-400 underLinecomponent font-PopMedium min-w-fit text-[12px]'
                              onClick={() =>
                                setUpdateShopCredentials((lastValue) => ({
                                  ...lastValue,
                                  logo: null,
                                }))
                              }
                            >
                              {
                                //Buton that delete a image File
                              }
                              {`supprimer`}
                            </button>
                          </div>
                        )}
                      </>
                    </div>
                  </div>
                  <div className='w-full flex flex-col justify-center  gap-1 font-PopRegular text-[12px] text-brand-neutral-600 dark:text-brand-neutral-200 '>
                    <span className='w-full max-w-2xl'>
                      {`Importez le logo principal de votre boutique. Il sera utilisé dans les listes, les cartes, les messages et l’interface de votre Assistant.`}
                    </span>
                  </div>
                </div>
              </div>
              <Linecomponent />

              <div className='flex flex-col gap-2'>
                <label className='font-sansSemi  text-Brand-neutral-800 dark:text-Brand-neutral-50 text-[14px]'>
                  Image de couverture de la boutique
                </label>
                <div className='w-full flex flex-col  gap-3 items-center justify-between relative'>
                  <div className='w-full flex pt-3 gap-4 items-start justify-between'>
                    <div className='min-w-fit w-fit flex flex-col gap-1 '>
                      <div>
                        {Authsession?.shop?.cover?.secureCloudUrl ||
                        UpdateShopCredentials?.cover?.secureCloudUrl ? (
                          <Image
                            className={`min-h-[85px] min-w-[85px] w-[85px] h-[85px] rounded-[14px] object-cover`}
                            width={500}
                            height={500}
                            alt='shop logo'
                            src={
                              UpdateShopCredentials?.cover?.secureCloudUrl ??
                              Authsession?.shop?.cover?.secureCloudUrl ??
                              '/avatars/4.png'
                            }
                            priority
                          />
                        ) : (
                          <div className='min-h-[85px] min-w-[85px] w-[85px] h-[85px] flex items-center justify-center bg-brand-neutral-200 dark:bg-brand-neutral-400/30 rounded-[14px]'>
                            <ImageDown className='text-brand-neutral-600  dark:text-brand-neutral-200/70 w-4 h-4' />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className='w-full flex flex-col gap-1 '>
                      <NewShopFileInput
                        onchange={(file) =>
                          setUpdateShopCredentials((lastValue) => ({
                            ...lastValue,
                            cover: file,
                          }))
                        }
                      />
                      <>
                        {UpdateShopCredentials?.cover?.secureCloudUrl && (
                          <div className='flex items-center justify-between w-full gap-2'>
                            <div className='flex items-center gap-1'>
                              <IconeComponent
                                color='text-brand-neutral-400 dark:text-brand-neutral-200'
                                size='13'
                                icone={<FaImage />}
                              />
                              <span className='text-brand-accent-500 dark:text-brand-accent-400 font-PopRegular text-[12px] Linecomponent-clamp-1 w-fit max-w-full'>
                                {`${UpdateShopCredentials?.cover?.localUrl}`}
                              </span>
                            </div>

                            <button
                              className='hover:opacity-70 hover:cursor-pointer text-brand-error-400 underLinecomponent font-PopMedium min-w-fit text-[12px]'
                              onClick={() =>
                                setUpdateShopCredentials((lastValue) => ({
                                  ...lastValue,
                                  cover: null,
                                }))
                              }
                            >
                              {
                                //Button that delete a image File
                              }
                              {`supprimer`}
                            </button>
                          </div>
                        )}
                      </>
                    </div>
                  </div>

                  <div className='w-full flex flex-col justify-center gap-1 font-PopRegular text-[12px]  text-brand-neutral-600 dark:text-brand-neutral-200'>
                    <span>
                      {`Ajoutez une image de couverture qui représentera visuellement votre boutique dans le tableau de bord et sur les pages publiques.`}
                    </span>
                  </div>
                  {/* <VideoPlayerCardCard top='bottom-[35px] ' /> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ShopDatasView;
