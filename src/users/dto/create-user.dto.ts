import { IsString, IsNotEmpty, IsEmail, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsString({
    message: "Le nom d'utilisateur doit être une chaîne de caractères.",
  })
  @IsNotEmpty({ message: "Le nom d'utilisateur est obligatoire." })
  username: string;

  @IsEmail({}, { message: "L'adresse email doit être valide." })
  @IsNotEmpty({ message: "L'adresse email est obligatoire." })
  email: string;

  @IsString({ message: 'Le statut doit être une chaîne de caractères.' })
  @IsOptional()
  status?: string;
}
