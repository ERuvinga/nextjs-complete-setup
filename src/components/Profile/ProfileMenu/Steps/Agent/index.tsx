'use client';
import { useEffect } from 'react';

//components
import IconeComponent from '@/components/Icons';
import NewShopFileInput from '@/components/Shops/InputFileShop';
import NewShopInputComponent from '@/components/Shops/InputField';

// customs components
//import { Switch } from '@/components/ui/switch';
import { NewAgentCustomDropDown } from '@/components/DropDown';

// customs hooks
import useCustomQuery from '@/hooks/useFetch';

//States and Datas
import { useAtom, useAtomValue } from 'jotai';
import { UpdateAgentState } from '@/states/Shop';
import {
  AuthSessionDatas,
  RefreshingAuthSession,
} from '@/states/Authentification';

//controllers
import { _getOwnerAgentDatas } from '@/controller/querry/Agent/agent.service';

//Icones
import { FaImage } from 'react-icons/fa6';
import {
  agentDatasTypes,
  AgentSpeakStyle,
} from '@/utils/customsTypes/Agents/agent.type';
import {
  IconeTypeDatas,
  paginationdatasType,
  QuerriesKeys,
} from '@/utils/constants/Types';
import ColorPalettePicker from '@/components/Shops/AgentColorPaletteSection';
import Linecomponent from '@/components/Line';
import Image from 'next/image';
import { UserRound } from 'lucide-react';
import parseQueryFilters from '@/controller/filter';
import LoaderPageComponent from '@/components/LoaderPageComponent';

//Types and Constants

const AgentDatasView = () => {
  // Atoms
  const [UpdateAgentDatas, setUpdateAgentDatas] = useAtom(UpdateAgentState);
  const Authsession = useAtomValue(AuthSessionDatas); // Session datas
  const RefreshAuthsession = useAtomValue(RefreshingAuthSession);

  //Querries functions
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);

  // querry who get popular category
  const getShopAgent = query.typedCustomQuery<{
    items: agentDatasTypes[];
    pagination: paginationdatasType;
  }>({
    key: QuerriesKeys.SETTING_AGENT,
    endPoint: `${process.env.NEXT_PUBLIC_GET_DEMO_AGENT}${parseQueryFilters({
      limit: 5,
      page: 1,
      search: '',
      shopId: Authsession?.shop?._id,
      ownerId: Authsession?.user?._id,
    })}`,
    _handleQuerry: _getOwnerAgentDatas,
    withoutToken: false,
  });

  // constants
  const NamesAgentDatas = [
    {
      label: `Nom de l'assistant`,
      placeholder: 'Entrez le nom du nouvel assistant',
      message:
        'Indique le nom que Portera votre Agent IA lors des échanges avec vos clients',
      isTexteArea: false,
      onChange: (caption: string) => {
        setUpdateAgentDatas((lastValue) => ({
          ...lastValue,
          name: caption,
        }));
      },
      defaultValue: UpdateAgentDatas?.name,
      isRequired: true,
    },
  ];

  const SpeaksAgentDatas = [
    {
      label: `Ton de l'assistant`,
      placeholder: `Definissez un petit resumé du ton de l'assistant`,
      message: `Décrivez brièvement la mission, le rôle et la façon dont votre Agent doit se présenter et répondre.`,
      isTexteArea: true,
      onChange: (caption: string) => {
        setUpdateAgentDatas((lastValue) => ({
          ...lastValue,
          personality: { ...lastValue?.personality, tone: caption },
        }));
      },
      defaultValue: UpdateAgentDatas?.personality?.tone,
      isRequired: true,
    },
  ];

  // select datas
  const AgentSelectFieldsDatas = [
    {
      label: 'Selectionner le style des reponses',
      icone: IconeTypeDatas.DOWNFILLED,
      TabDatas: AgentSpeakStyle,
      isLoading: false,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onSelect: (value: any | string) => {
        setUpdateAgentDatas((lastValue) => ({
          ...lastValue,
          personality: { ...lastValue?.personality, speakingStyle: value },
        }));
      },
      selectedValue: `${UpdateAgentDatas?.personality?.speakingStyle}`,
    },
  ];

  useEffect(() => {
    getShopAgent?.refetch();
  }, [RefreshAuthsession]);

  useEffect(() => {
    // save Datas
    if (getShopAgent?.isSuccess) {
      console.log('---- Agent Informations ---');
      console.log(getShopAgent?.data?.items[0]);
      setUpdateAgentDatas((lastAgentDatas) => ({
        ...lastAgentDatas,
        _id: getShopAgent?.data?.items[0]._id,
        name: getShopAgent?.data?.items[0].name,
        avatar: getShopAgent?.data?.items[0].avatar,
        maincolor: getShopAgent?.data?.items[0].maincolor,
        personality: {
          ...lastAgentDatas?.personality,
          tone: getShopAgent?.data?.items[0].personality?.tone,
          speakingStyle:
            getShopAgent?.data?.items[0].personality?.speakingStyle,
        },
      }));
    }
  }, [getShopAgent?.status]);

  return (
    <>
      {!UpdateAgentDatas?._id ? (
        <>
          <LoaderPageComponent />
        </>
      ) : (
        <div className='w-full h-full pb-4 overflow-hidden xl:overflow-y-auto'>
          <div className='w-full flex flex-col p-[12px] smd:p-[32px] smd:py-[32px] gap-4 exl:w-[80%] mb-4 h-fit rounded-[10px] bg-white dark:bg-brand-neutral-800'>
            <div className='w-full  font-PopBold smd:text-[18px] text-brand-neutral-800 dark:text-brand-neutral-50'>
              {`Mise à jours de l’assistant de la boutique`}
            </div>
            <div className=' flex flex-col gap-8'>
              <div className='w-full flex flex-col gap-3'>
                <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-2xl'>
                  {`Personnalisez le comportement de votre Agent IA pour qu’il s’adapte parfaitement au style et aux besoins de votre boutique. Definissez le ton, l’attitude et la façon dont il répondra à vos clients pour offrir une expérience cohérente et engageante.`}
                </span>
              </div>

              <Linecomponent />

              <div className='w-full flex flex-col gap-3'>
                <div className='w-full  font-PopBold smd:text-[18px] text-brand-neutral-800 dark:text-brand-neutral-50'>
                  {`Nom & Description de l’assistant`}
                </div>
                <div className='w-full flex flex-col gap-3'>
                  <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-2xl'>
                    {`Choisis un nom unique et ajoute une description claire.`}
                  </span>
                </div>
              </div>
              <div className='flex flex-col gap-[18px]'>
                {NamesAgentDatas.map((item, index) => (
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
              <div className='flex flex-col gap-2'>
                <label className='font-sansSemi text-Brand-neutral-800 dark:text-Brand-neutral-50  text-[14px]'>
                  Avatar de votre assistant
                </label>
                <div className='w-full flex flex-col gap-3 items-center justify-between'>
                  <div className='w-full flex pt-3 gap-4 items-start justify-between'>
                    <div className='min-w-fit w-fit flex flex-col gap-1 '>
                      <div>
                        {Authsession?.agent?.avatar?.secureCloudUrl ||
                        UpdateAgentDatas?.avatar?.secureCloudUrl ? (
                          <Image
                            className={`min-h-[85px] min-w-[85px] w-[85px] h-[85px] rounded-[14px] object-cover`}
                            width={500}
                            height={500}
                            alt='shop logo'
                            src={
                              UpdateAgentDatas?.avatar?.secureCloudUrl ??
                              Authsession?.agent?.avatar?.secureCloudUrl ??
                              '/avatars/4.png'
                            }
                            priority
                          />
                        ) : (
                          <div className='min-h-[85px] min-w-[85px] w-[85px] h-[85px] flex items-center justify-center bg-brand-neutral-200 dark:bg-brand-neutral-400/30 rounded-[14px]'>
                            <UserRound className='text-brand-neutral-600  dark:text-brand-neutral-200/70 w-4 h-4' />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className='w-full flex flex-col gap-1 '>
                      <NewShopFileInput
                        onchange={(file) =>
                          setUpdateAgentDatas((lastValue) => ({
                            ...lastValue,
                            avatar: file,
                          }))
                        }
                      />
                      <>
                        {UpdateAgentDatas?.avatar?.secureCloudUrl && (
                          <div className='flex items-center justify-between w-full gap-2'>
                            <div className='flex items-center gap-1'>
                              <IconeComponent
                                color='text-brand-neutral-400 dark:text-brand-neutral-200'
                                size='13'
                                icone={<FaImage />}
                              />
                              <span className='text-brand-accent-500 dark:text-brand-accent-400 font-PopRegular text-[12px] line-clamp-1 w-fit max-w-full'>
                                {`${UpdateAgentDatas?.avatar?.localUrl}`}
                              </span>
                            </div>

                            <button
                              className='hover:opacity-70 hover:cursor-pointer text-brand-error-400 underline font-PopMedium min-w-fit text-[12px]'
                              onClick={() =>
                                setUpdateAgentDatas((lastValue) => ({
                                  ...lastValue,
                                  avatar: null,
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
                    <span className='w-full max-w-3xl'>
                      {`Définis l’image de ton assistant et renforce l'identité de ta marque grâce à un avatar unique. Ce visuel représentera ton Agent sur toutes les interactions clés avec tes clients.`}
                    </span>
                  </div>
                </div>
              </div>
              <Linecomponent />

              <div className='w-full flex flex-col gap-3'>
                <div className='w-full  font-PopBold smd:text-[18px] text-brand-neutral-800 dark:text-brand-neutral-50'>
                  {`Personnalité & Style d’interaction`}
                </div>
                <div className='w-full flex flex-col gap-3'>
                  <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-3xl'>
                    {`Affinez la manière dont votre Agent IA s’exprime. Definissez le ton, l' attitude, un niveau de formalité et une intention générale. Ces paramètres influencent profondément l’expérience que vivront vos clients lorsqu’ils interagiront avec votre Assistant.`}
                  </span>
                </div>
              </div>
              <div className='flex flex-col gap-[18px]'>
                {SpeaksAgentDatas.map((item, index) => (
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
              <div className='w-full  flex flex-col mlg:flex-row gap-3'>
                {AgentSelectFieldsDatas.map((item, index) => (
                  <NewAgentCustomDropDown
                    label={item.label}
                    icone={item.icone}
                    key={`${item.label}_${index}`}
                    isLoading={item.isLoading}
                    DataTable={item.TabDatas}
                    onSelect={item.onSelect}
                    selected={item.selectedValue}
                  />
                ))}
              </div>

              <Linecomponent />
              <div className='w-full flex flex-col gap-3'>
                <div className='w-full  font-PopBold smd:text-[18px] text-brand-neutral-800 dark:text-brand-neutral-50'>
                  {`Couleurs & Apparence de l’assistant`}
                </div>
                <div className='w-full flex flex-col gap-3'>
                  <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-3xl'>
                    {`Personnalisez l’apparence visuelle de votre assistant en choisissant les couleurs principales. Ces couleurs seront utilisées dans les bulles de messages, les boutons, les bordures et les éléments de l’interface pour refléter l’identité de votre boutique et offrir une expérience cohérente et attrayante.`}
                  </span>
                </div>
              </div>
              <ColorPalettePicker
                selected={UpdateAgentDatas?.maincolor}
                onSelect={(color) => {
                  console.log(color);
                  setUpdateAgentDatas((lastValue) => ({
                    ...lastValue,
                    maincolor: color,
                  }));
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AgentDatasView;
