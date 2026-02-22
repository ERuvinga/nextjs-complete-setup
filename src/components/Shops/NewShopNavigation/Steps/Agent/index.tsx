'use client';
import { useEffect } from 'react';

//components
import IconeComponent from '@/components/Icons';
import NewShopFileInput from '@/components/Shops/InputFileShop';
import NewShopInputComponent from '@/components/Shops/InputField';

// customs components
//import { Switch } from '@/components/ui/switch';
import { NewAgentCustomDropDown } from '@/components/DropDown';

// customs Hooks

//States and Datas
import { useAtom } from 'jotai';
import { newAgentState } from '@/states/Shop';

//Icones
import { FaImage } from 'react-icons/fa6';
import {
  AgentPersonalityTon,
  AgentSpeakStyle,
} from '@/utils/customsTypes/Agents/agent.type';
import { IconeTypeDatas } from '@/utils/constants/Types';
import ColorPalettePicker from '@/components/Shops/AgentColorPaletteSection';

//Types and Constants

const AgentDatasView = () => {
  // Atoms
  const [NewAgentDatas, setNewAgentDatas] = useAtom(newAgentState);

  // constants
  const InfosShopDatasDatas = [
    {
      label: `Nom de l'assistant`,
      placeholder: 'Entrez le nom du nouvel assistant',
      message:
        'Indique le nom que portera votre Agent IA lors des échanges avec vos clients',
      isTexteArea: false,
      onChange: (caption: string) => {
        setNewAgentDatas((lastValue) => ({
          ...lastValue,
          name: caption,
        }));
      },
      defaultValue: NewAgentDatas?.name,
      isRequired: true,
    },
    {
      label: 'Bio',
      placeholder: 'Petite description',
      message: `Décrivez brièvement la mission, le rôle et la façon dont votre Agent doit se présenter.`,
      isTexteArea: true,
      onChange: (caption: string) => {
        setNewAgentDatas((lastValue) => ({
          ...lastValue,
          description: caption,
        }));
      },
      defaultValue: NewAgentDatas?.description,
      isRequired: true,
    },
  ];

  // select datas
  const GlobalDatasSelectNewCourse = [
    {
      label: `Selectioner le ton de l'assistant`,
      icone: IconeTypeDatas.DOWNFILLED,
      TabDatas: AgentPersonalityTon,
      isLoading: false,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onSelect: (value: any | string) => {
        setNewAgentDatas((lastValue) => ({
          ...lastValue,
          personality: { ...lastValue?.personality, tone: value },
        }));
      },
      selectedValue: NewAgentDatas?.personality?.tone,
    },
    {
      label: 'Selectionner le style des reponses',
      icone: IconeTypeDatas.DOWNFILLED,
      TabDatas: AgentSpeakStyle,
      isLoading: false,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onSelect: (value: any | string) => {
        setNewAgentDatas((lastValue) => ({
          ...lastValue,
          personality: { ...lastValue?.personality, speakingStyle: value },
        }));
      },
      selectedValue: `${NewAgentDatas?.personality?.speakingStyle}`,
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
          Configuration de l’assistant de la boutique
        </div>
        <div className=' flex flex-col gap-8'>
          <div className='w-full flex flex-col gap-3'>
            <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-2xl'>
              {`Personnalise le comportement de ton Agent IA pour qu’il s’adapte parfaitement au style et aux besoins de ta boutique. Choisis le ton, l’attitude et la façon dont il répondra à tes clients pour offrir une expérience cohérente et engageante.`}
            </span>
          </div>
          <div className='flex flex-col gap-2'>
            <label className='font-sansSemi text-Brand-neutral-800 dark:text-Brand-neutral-50  text-[14px]'>
              Avatar de votre assistant
            </label>
            <div className='w-full flex flex-col gap-3 items-center justify-between'>
              <div className='w-full flex flex-col gap-1 '>
                <NewShopFileInput
                  onchange={(file) =>
                    setNewAgentDatas((lastValue) => ({
                      ...lastValue,
                      avatar: file,
                    }))
                  }
                />
                <>
                  {NewAgentDatas?.avatar?.secureCloudUrl && (
                    <div className='flex items-center justify-between w-full gap-2'>
                      <div className='flex items-center gap-1'>
                        <IconeComponent
                          color='text-brand-neutral-400 dark:text-brand-neutral-200'
                          size='13'
                          icone={<FaImage />}
                        />
                        <span className='text-brand-accent-500 dark:text-brand-accent-400 font-PopRegular text-[12px] line-clamp-1 w-fit max-w-full'>
                          {`${NewAgentDatas?.avatar?.localUrl}`}
                        </span>
                      </div>

                      <button
                        className='hover:opacity-70 hover:cursor-pointer text-brand-error-400 underline font-PopMedium min-w-fit text-[12px]'
                        onClick={() =>
                          setNewAgentDatas((lastValue) => ({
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
                <span className='w-full max-w-3xl'>
                  {`Définis l’image de ton assistant et renforce l'identité de ta marque grâce à un avatar unique. Ce visuel représentera ton Agent sur toutes les interactions clés avec tes clients.`}
                </span>
              </div>
            </div>
          </div>

          <Line />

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
              {`Personnalité & Style d’interaction`}
            </div>
            <div className='w-full flex flex-col gap-3'>
              <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-3xl'>
                {`Affinez la manière dont votre Agent IA s’exprime. Choisissez un ton, une attitude, un niveau de formalité et une intention générale. Ces paramètres influencent profondément l’expérience que vivront vos clients lorsqu’ils interagiront avec votre Assistant.`}
              </span>
            </div>
          </div>
          <div className='w-full  flex flex-col mlg:flex-row gap-3'>
            {GlobalDatasSelectNewCourse.map((item, index) => (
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

          <Line />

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
            selected={NewAgentDatas?.maincolor}
            onSelect={(color) => {
              console.log(color);
              setNewAgentDatas((lastValue) => ({
                ...lastValue,
                maincolor: color,
              }));
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default AgentDatasView;
