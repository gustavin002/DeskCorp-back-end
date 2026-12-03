-- AlterTable
ALTER TABLE "chamados" ADD COLUMN     "usuarioId" INTEGER;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;
