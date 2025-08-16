import ManageNumber from 'modules/Shared/Components/ManageNumber';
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

  return (
    <span className={`inline-gap text-right`} {...rest}>
      <span dir="ltr">
        <ManageNumber
          type='bigNum'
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
