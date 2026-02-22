'use client';
import { useEffect } from 'react';

//components
import IconeComponent from '@/components/Icons';
import NewShopFileInput from '@/components/Shops/InputFileShop';
import NewShopInputComponent from '@/components/Shops/InputField';

//import { Switch } from '@/components/ui/switch';

// customs Hooks

//States and Datas
import { useAtom } from 'jotai';
import { newShopState } from '@/states/Shop';

//Icones
import { FaImage } from 'react-icons/fa6';

//Types and Constants

const ShopDatasView = () => {
  // Atoms
  const [NewShopDatas, setNewShopDatas] = useAtom(newShopState);

  //Handles
  // 1. Adding datas
  // const CreatePrerequis = () => {
  //   const NewList = [...listOfPrerequisInCours];

  //   //adding prerequis
  //   NewList.push(NewPrerequis);
  //   // updating List State
  //   setListOfPrerequisInCours(NewList);

  //   // reset New prerequis State
  //   setNewPrerequis({} as PrerequisDatasType);
  // };

  // 3. Categorries of Shops Integrated
  // const getShopsCategorries = query.customAuthQuery({
  //   key: QuerriesKeys.NEW_COURSE_CATEGORY,
  //   EndPoint: `${process.env.NEXT_PUBLIC_GET_CATEGORIES}`,
  // });

  // constants
  const InfosShopDatasDatas = [
    {
      label: 'Nom de la Boutique',
      placeholder: 'Entrez le nom de votre boutique',
      message: '',
      isTexteArea: false,
      onChange: (caption: string) => {
        setNewShopDatas((lastValue) => ({
          ...lastValue,
          designation: caption,
        }));
      },
      defaultValue: NewShopDatas?.designation,
      isRequired: true,
    },
    {
      label: 'Description',
      placeholder: 'Entrez une petite Bio',
      message: `Prenez un instant pour décrire votre boutique : ce que vous vendez, votre clientèle, vos valeurs…
Votre Assistant s’en servira pour mieux vous représenter.`,
      isTexteArea: true,
      onChange: (caption: string) => {
        setNewShopDatas((lastValue) => ({
          ...lastValue,
          description: caption,
        }));
      },
      defaultValue: NewShopDatas?.description,
      isRequired: true,
    },
  ];

  const CredentialsShopDatas = [
    {
      label: 'Type de boutique',
      placeholder: 'Renseignez le type de votre boutique',
      message:
        'Précisez le type de votre boutique en ligne (Shopify, WooCommerce, PrestaShop…)',
      isTexteArea: false,
      onChange: (caption: string) => {
        setNewShopDatas((lastValue) => ({
          ...lastValue,
          credentials: {
            ...lastValue?.credentials,
            type: caption,
          },
        }));
      },
      defaultValue: NewShopDatas?.credentials?.type,
      isRequired: true,
    },
    {
      label: 'Lien',
      placeholder: 'Entrez le Lien de votre boutique',
      message: `Renseignez l’adresse complète de votre boutique (ex : https://votre-shop.com
).`,
      isTexteArea: false,
      onChange: (caption: string) => {
        setNewShopDatas((lastValue) => ({
          ...lastValue,
          credentials: {
            ...lastValue?.credentials,
            link: caption,
          },
        }));
      },
      defaultValue: NewShopDatas?.credentials?.link,
      isRequired: true,
    },
  ];

  useEffect(() => {
    //getShopsCategorries.refetch(); // get Categories in App
  }, []);

  // components

  const Line = () => {
    return (
      <div className='w-full h-[0.5px] bg-brand-neutral-300/60 dark:bg-brand-neutral-600/40' />
    );
  };

  return (
    <div className='w-full h-full pb-4 xl:overflow-y-scroll'>
      <div className='w-full flex flex-col p-[12px] smd:p-[32px] smd:py-[32px] gap-4 exl:w-[80%] mb-4 h-fit rounded-[10px] bg-white dark:bg-brand-neutral-800'>
        <div className='w-full  font-PopBold smd:text-[18px] text-brand-neutral-800 dark:text-brand-neutral-50'>
          Ajouter une Boutique
        </div>
        <div className=' flex flex-col gap-8'>
          <div className='w-full flex flex-col gap-3'>
            <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-2xl'>
              {`Renseignez les informations essentielles de votre boutique. Ces données permettront à votre Agent IA de mieux comprendre votre activité et d’adapter ses réponses à vos clients.`}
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
          <Line />

          <div className='w-full flex flex-col gap-3'>
            <div className='w-full  font-PopBold smd:text-[18px] text-brand-neutral-800 dark:text-brand-neutral-50'>
              Informations sur la Boutique
            </div>
            <div className='w-full flex flex-col gap-3'>
              <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-2xl'>
                {`Partagez les informations clés de votre boutique. Votre Agent IA s’appuiera sur ces données pour personnaliser son comportement et optimiser la gestion de votre e-commerce.`}
              </span>
            </div>
          </div>
          <div className='flex flex-col smd:flex-row gap-[18px]'>
            {CredentialsShopDatas?.map((item, index) => (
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
          <Line />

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
              <div className='w-full flex flex-col gap-1 '>
                <NewShopFileInput
                  onchange={(file) =>
                    setNewShopDatas((lastValue) => ({
                      ...lastValue,
                      logo: file,
                    }))
                  }
                />
                <>
                  {NewShopDatas?.logo?.secureCloudUrl && (
                    <div className='flex items-center justify-between w-full gap-2'>
                      <div className='flex items-center gap-1'>
                        <IconeComponent
                          color='text-brand-neutral-400 dark:text-brand-neutral-200'
                          size='13'
                          icone={<FaImage />}
                        />
                        <span className='text-brand-accent-500 dark:text-brand-accent-400 font-PopRegular text-[12px] line-clamp-1 w-fit max-w-full'>
                          {`${NewShopDatas?.logo?.localUrl}`}
                        </span>
                      </div>

                      <button
                        className='hover:opacity-70 hover:cursor-pointer text-brand-error-400 underline font-PopMedium min-w-fit text-[12px]'
                        onClick={() =>
                          setNewShopDatas((lastValue) => ({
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
              <div className='w-full flex flex-col justify-center  gap-1 font-PopRegular text-[12px] text-brand-neutral-600 dark:text-brand-neutral-200 '>
                <span className='w-full max-w-2xl'>
                  {`Importez le logo principal de votre boutique. Il sera utilisé dans les listes, les cartes, les messages et l’interface de votre Assistant.`}
                </span>
              </div>
            </div>
          </div>
          <div className='flex flex-col gap-2'>
            <label className='font-sansSemi  text-Brand-neutral-800 dark:text-Brand-neutral-50 text-[14px]'>
              Image de couverture de la boutique
            </label>
            <div className='w-full flex flex-col  gap-3 items-center justify-between relative'>
              <div className='w-full flex flex-col gap-1 '>
                <NewShopFileInput
                  onchange={(file) =>
                    setNewShopDatas((lastValue) => ({
                      ...lastValue,
                      cover: file,
                    }))
                  }
                />
                <>
                  {NewShopDatas?.cover?.secureCloudUrl && (
                    <div className='flex items-center justify-between w-full gap-2'>
                      <div className='flex items-center gap-1'>
                        <IconeComponent
                          color='text-brand-neutral-400 dark:text-brand-neutral-200'
                          size='13'
                          icone={<FaImage />}
                        />
                        <span className='text-brand-accent-500 dark:text-brand-accent-400 font-PopRegular text-[12px] line-clamp-1 w-fit max-w-full'>
                          {`${NewShopDatas?.cover?.localUrl}`}
                        </span>
                      </div>

                      <button
                        className='hover:opacity-70 hover:cursor-pointer text-brand-error-400 underline font-PopMedium min-w-fit text-[12px]'
                        onClick={() =>
                          setNewShopDatas((lastValue) => ({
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
  );
};

export default ShopDatasView;
