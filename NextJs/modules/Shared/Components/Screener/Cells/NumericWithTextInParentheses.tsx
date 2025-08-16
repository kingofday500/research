import ManageNumber from 'modules/Shared/Components/ManageNumber';
import { useTranslation } from 'react-i18next';
interface INumericWithTextInParentheses {
  parenthesesText?: string;
  value: any;
  unit?: string | null;
  [key: string]: any;
}
const NumericWithTextInParentheses = ({
  parenthesesText,
  value,
  unit,
  ...rest
}: INumericWithTextInParentheses) => {
  const { t } = useTranslation()

  return (
    <span className={`inline-gap text-right`} {...rest}>
      <span dir="ltr">
        <ManageNumber
          type='bigNum'
          tooltipPrefix={t("baseCurrency")}
          value={value}
          option={{
            prefix: unit ? unit : '',
          }}
        />
      </span>
      {parenthesesText && <>({parenthesesText})</>}
      {'  '}
    </span>
  );
};
export default NumericWithTextInParentheses;
