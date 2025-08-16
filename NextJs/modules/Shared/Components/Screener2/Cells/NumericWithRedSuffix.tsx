import ManageNumber from 'modules/Shared/Components/ManageNumber';
import { useTranslation } from 'react-i18next';

const NumericWithRedSuffix = ({
  refSuffix,
  value,
}: {
  refSuffix?: string;
  value: any;
}) => {
   const {t}= useTranslation() 
  return (
    <span
      className={`custom-cell inline-gap text-right numeric-red-suffix-cell`}
    >
      <span dir="ltr">
        <ManageNumber
          type='bigNum'
          tooltipPrefix={t("baseCurrency")}
          value={value}
        // options={{ prefix: '', inheritColor: true }}
        />
      </span>
      {refSuffix && <span className="red">{refSuffix}</span>}
    </span>
  );
};
export default NumericWithRedSuffix;
