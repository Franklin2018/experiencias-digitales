import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';

/**
 * Valida que el valor sea una fecha en formato ISO (YYYY-MM-DD)
 * igual o posterior a la fecha actual (solo fecha, sin hora).
 */
export function IsFutureDate(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isFutureDate',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any) {
          if (typeof value !== 'string') return false;

          const inputDate = new Date(value + 'T00:00:00');
          if (isNaN(inputDate.getTime())) return false;

          const today = new Date();
          today.setHours(0, 0, 0, 0);

          return inputDate.getTime() >= today.getTime();
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} debe ser una fecha válida igual o posterior a hoy`;
        },
      },
    });
  };
}
